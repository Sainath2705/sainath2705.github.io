"""Rebuild the sample results for the interactive demos from two local project checkouts."""
from pathlib import Path
import csv, json, sys, tempfile, itertools, math
import pandas as pd
import numpy as np

out=Path(__file__).resolve().parent
cte,retail=[Path(x).resolve() for x in sys.argv[1:3]]
sys.path.insert(0,str(cte))
import canteen_analytics as cq
df=pd.read_csv(cte/'data/canteen_dataset_300_rows.csv')
with tempfile.TemporaryDirectory() as td:
    model=cq.train_canteen_models(df,model_path=Path(td)/'model.joblib',metadata_path=Path(td)/'metadata.json')
plans={}
for weather,event,supply in itertools.product(['Sunny','Cloudy','Rainy'],['Normal','Exam','Festival'],['Medium','Low','High']):
    result=cq.predict_canteen_forecast(model,{'weather':weather,'event':event,'forecastDate':'2025-10-28'},supply)
    plans[weather+event+supply]={'people':result['predictedFootfall'],'menu':[[x['itemName'],x['predictedDemand'],x['suggestedProduction']] for x in result['menuPlan']], 'alert':bool(result['donationAlert'])}
assert len(plans)==27
print(plans['SunnyNormalMedium'],plans['RainyExamHigh'])
# Retail model functions are imported from the local Flask project.
sys.path.insert(0,str(retail))
from app.ml_model import _build_multivariate_training_frames,_train_best_model
months=pd.date_range('2023-01-01', periods=36, freq='MS')
rng=np.random.default_rng(27)
rows=[]
for i,date in enumerate(months):
    for town,weight in [('Mysuru',1),('Bengaluru',1.33)]:
        for name,kind,price,base in [('Notebook','Stationery',75,174),('Earphones','Electronics',645,31),('Coffee','Groceries',190,98),('Pens','Stationery',25,205),('Tea','Groceries',110,87),('USB cable','Electronics',255,53)]:
            units=round(base*weight*(1+i*0.012+0.14*math.sin(i*math.pi/6+2.2)+rng.normal(0,.08)))
            rows.append([town+' Central',town,'Karnataka',name,kind,price,units,price*units,date.date().isoformat()])
sales=pd.DataFrame(rows,columns='store_name city state product_name category price quantity revenue sale_date'.split())
sales.to_csv(out/'sample_sales_data.csv',index=False)
ret={}
for place in ['All stores','Mysuru','Bengaluru']:
    f=sales if place=='All stores' else sales[sales.city==place]
    pack=_build_multivariate_training_frames(f)
    result=_train_best_model(pack['historical'])
    forecast=float(result['model'].predict(pack['future'][result['feature_columns']])[0])
    assert np.isfinite(forecast)
    ret[place]={'history':f.groupby('sale_date').revenue.sum().tolist(),'units':f.groupby('sale_date').quantity.sum().tolist(),'products':{k:v.groupby('sale_date').revenue.sum().tolist() for k,v in f.groupby('product_name')},'winner':result['best_model_name'],'prediction':round(forecast),'scores':result['scores']}
    print(place,result['best_model_name'],round(forecast),result['scores'])
(out/'scenarios.js').write_text('const plans = '+json.dumps(plans,indent=1)+';\nconst sales = '+json.dumps(ret,indent=1)+';\n')
