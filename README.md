# Sainath’s portfolio

[Explore the portfolio](https://sainath2705.github.io/)

Three interactive demos run in the browser without a database, an account or real payments.

| Demo | Try it | Original project |
| --- | --- | --- |
| [CanteenIQ](https://sainath2705.github.io/canteen.html) | Choose a scenario and download a preparation plan | [CanteenIQ source](https://github.com/Sainath2705/college_canteen_waste_management) |
| [Retail Intelligence](https://sainath2705.github.io/retail.html) | Compare monthly revenue and model scores | [Dashboard source](https://github.com/Sainath2705/Retail_store_data_analysis) |
| [Stall 42](https://sainath2705.github.io/stall.html) | Place a sample order and move it through the kitchen queue | [Ordering source](https://github.com/Sainath2705/Food-stall) |

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` in this directory and open [the local preview](http://127.0.0.1:8000/). Use **Change plot** to switch between three mathematical illustrations.

## Data and limitations

- [generate.py](generate.py) prepares the canteen plans from 300 sample days and fits retail models on [synthetic sales records](sample_sales_data.csv). The site loads the results from [scenarios.js](scenarios.js).
- To regenerate, check out the two linked Python projects. Install their Flask and model dependencies in a virtual environment. Run `python generate.py ../college_canteen_waste_management ../Retail_store_data_analysis` using paths to your checkouts. The retail model uses the ME frequency available in pandas 2.2. Keep the generated CSV and scenario data together.
- Both retail models have negative R² on the example’s three-month holdout. The chart demonstrates the workflow. Its forecast is unsuitable for business planning.
- The ordering demo simulates payment. Orders stay in memory until the tab reloads.
- See [font licenses](font-licenses.txt) for DM Sans and Fraunces.
