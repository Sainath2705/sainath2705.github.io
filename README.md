# Sainath · AI and software projects

[Open the portfolio](https://sainath2705.github.io/) to try all six interactive demos. No account or API key is required. The standalone version stores scenarios and transactions only in the current browser. Use example data on shared computers.

| Project | What to try | Implementation |
| --- | --- | --- |
| Hospital resource allocation | Change the number of beds and examine the seven-day shortfall | Ridge regression on synthetic data, saved scenarios |
| Resume and job matcher | Compare one resume with several job descriptions | TF-IDF, cosine similarity, skill matching |
| Personal finance tracker | Try the sample month, set a budget and export categories | Integer paise, month filters, CSV export |
| [CanteenIQ](canteen.html) | Change weather, campus event and supply, then export the plan | Random Forest, 27 saved preparation plans |
| [Retail Intelligence](retail.html) | Compare sales, products and store forecasts | 36 months of synthetic sales and R² evaluation |
| [Stall 42](stall.html) | Take a demo order from the counter to pickup | In-memory queue and simulated payment |

The browser edition of the first three projects uses JavaScript for inference and keeps resume text in memory. The capacity model is for education. Its data and staffing assumptions are synthetic.

## Run locally

Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local preview](http://127.0.0.1:8000/). The static demos use no live payment credentials or personal datasets.

## Forecasting demos

[CanteenIQ](https://github.com/Sainath2705/college_canteen_waste_management) uses 300 sample days. [Retail Intelligence](https://github.com/Sainath2705/Retail_store_data_analysis) compares two models on [synthetic records](sample_sales_data.csv). Both have negative R² on the three-month holdout, so these forecasts are examples only. The [Stall 42 application](https://github.com/Sainath2705/Food-stall) adds server-side storage and QR checkout to the workflow shown here.

The two forecasting examples load saved results from [scenarios.js](scenarios.js). To rebuild the results, install the Python dependencies of both source projects and run `python generate.py ../college_canteen_waste_management ../Retail_store_data_analysis` with local checkout paths. The sales model uses pandas 2.2 month-end frequencies.

[Font licenses](font-licenses.txt)
