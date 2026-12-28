---
source: "forecasting-arima-untuk-skripsi"
title: "ARIMA Forecasting for an Undergraduate Thesis: A Python Example"
seoTitle: "ARIMA Forecasting in Python: A Thesis Example"
description: "ARIMA forecasting in Python for a thesis: check stationarity, split time series data, evaluate MAE and RMSE, and read the forecast output step by step."
keywords: "arima forecasting python, arima python example, time series forecasting thesis, sarima python, statsmodels arima, forecasting methods for thesis"
excerpt: "A forecasting example for a thesis: splitting time series data, checking stationarity, comparing against a baseline, and reading MAE and RMSE."
coverAlt: "Infographic of a time series chart with a history line and an ARIMA forecast line"
ogImageAlt: "ARIMA forecasting for a thesis, with a forecast evaluation chart"
image:
  src: "/static/images/blog/forecasting-arima-untuk-skripsi-en.webp"
  width: 1200
  height: 630
---

Forecasting estimates future values from data recorded in sequence. In an undergraduate thesis, forecasting suits research questions about sales trends, visitor counts, energy consumption, or any other indicator measured at regular intervals. ARIMA is one of the classic methods for time series data with autocorrelation.

ARIMA stands for AutoRegressive Integrated Moving Average. To show the ARIMA forecasting workflow for a thesis, this article uses the weekly CO2 sample data that ships with the statsmodels package, resampled to monthly values. The data is only practice material. Replace it with your own research data once you understand the order of the checks and the evaluation.

<h2>Understanding the ARIMA order</h2>

ARIMA(p, d, q) has three components. p is the number of lags of past values in the autoregressive part, d is the number of differencing steps that make the data more stationary, and q is the number of lags of forecast errors in the moving average part. You can add a seasonal order when a pattern repeats every 12 months, as it does in monthly data. In the code below, seasonal\_order=(1, 1, 1, 12) marks a yearly pattern.

ARIMA assumes that values are related over time. The model does not automatically capture policy changes or unusual events that are not reflected in the historical data. If the data shows heteroskedasticity or large outliers, a transformation or a different model may fit better.

<h2>A forecasting workflow you can defend</h2>

1. Define the target, the data frequency, and the forecast horizon. A 12-month forecast from monthly data is not the same as a 12-day forecast from daily data.
2. Plot the data and check for missing values. Do not fill every missing value without explaining why.
3. Test for stationarity, for example with the augmented Dickey-Fuller (ADF) test. If the p-value is high, you may need differencing. Run the test on the training data, not on the whole dataset.
4. Choose the p, d, q order using ACF, PACF, AIC, or a grid search on the training data. Do not choose the order based on test data scores.
5. Check the residuals with plots, autocorrelation, and relevant tests. Residuals that still show a pattern mean the model has not captured all the information.
6. Split the data chronologically. The most recent data becomes the test set. Calculate MAE and RMSE, and compare them with a baseline such as a seasonal naive forecast.

<h2>ARIMA forecasting code example</h2>

Install the required packages in your Python environment.

<pre class="article-code" tabindex="0" role="region" aria-label="Command to install scikit-learn and statsmodels"><code class="language-bash">python -m pip install scikit-learn statsmodels
</code></pre>

The code below resamples the weekly CO2 data to monthly values, interpolates the empty months, and uses the last 24 months as test data. The training data is used to fit the model, and the test data is used only for the final evaluation.

<pre class="article-code" tabindex="0" role="region" aria-label="Python code example for ARIMA forecasting"><code class="language-python">import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error
from statsmodels.datasets import co2
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.stattools import adfuller

seri = (
    co2.load_pandas()
    .data["co2"]
    .resample("MS")
    .mean()
    .interpolate()
)

train, test = seri.iloc[:-24], seri.iloc[-24:]
p_value = adfuller(train)[1]
print("ADF p-value (training data):", round(p_value, 3))

model = ARIMA(
    train,
    order=(1, 1, 1),
    seasonal_order=(1, 1, 1, 12),
)
fit = model.fit()
pred = fit.forecast(steps=len(test))

naive = np.tile(train.iloc[-12:].to_numpy(), 2)
rmse_naive = np.sqrt(mean_squared_error(test, naive))
print("Seasonal naive RMSE:", round(rmse_naive, 2))

mae = mean_absolute_error(test, pred)
rmse = np.sqrt(mean_squared_error(test, pred))
print("MAE:", round(mae, 2))
print("RMSE:", round(rmse, 2))
print("First 3 months of the forecast:")
print(pred.head(3).round(1).to_string())
</code></pre>

Here is the output we got when we ran the code with Python 3.13.18, scikit-learn 1.10.0, and statsmodels (both 0.14.6 and 0.15.0):

<pre class="article-code article-output" tabindex="0" role="region" aria-label="Output of the ARIMA forecasting example"><code>ADF p-value (training data): 0.999
Seasonal naive RMSE: 2.07
MAE: 0.33
RMSE: 0.41
First 3 months of the forecast:
2000-01-01    369.0
2000-02-01    369.8
2000-03-01    370.7
Freq: MS
</code></pre>

<h2>Reading the results and comparing with a baseline</h2>

An ADF p-value of 0.999 on the training data means the monthly CO2 data in the training period is not stationary in its original form. This value is consistent with an upward trend. Differencing with d=1 and D=1 lets the model work on changes in the data. One test is not enough to justify that decision; you still need to check the plot and how the residuals behave.

On the 24-month test data, MAE is 0.33 and RMSE is 0.41. The seasonal naive RMSE of 2.07 comes from repeating the last 12 months of the training data. ARIMA produces smaller errors on this particular split of the sample data, but that does not prove the method is always better. The results can change if the training period, the order, or the library versions differ.

MAE is easy to read because it uses the same units as the data. RMSE gives more weight to large errors. Report both when they are relevant and explain why you use each one. If actual values are close to zero, MAPE can blow up, so it is not always a good fit. Also show a forecast plot with prediction intervals when they are available.

<h2>Avoiding common mistakes</h2>

Do not shuffle time series data when you split it into training and test sets. If the last month ends up in the training data and an earlier month ends up in the test data, the model gets information from the future. This mistake inflates the evaluation scores and does not reflect real-world use.

Do not keep choosing the ARIMA order based on test data scores. Keep the test data for the final evaluation, after you have chosen a candidate using the training and validation data. For a thesis, record every candidate and the reason you chose it so the process can be reproduced.

The model in this code is already a SARIMA with order (1, 1, 1)(1, 1, 1, 12). If the seasonal pattern is not captured well or the residuals still show a pattern, try other orders and compare the results on the training or validation data. LSTM can be an alternative, especially for large datasets and non-linear patterns, but it needs more work on architecture, normalization, and tuning. LSTM is not automatically better than ARIMA.

For category labels that do not depend on time order, read the [Random Forest classification example for a thesis](/en/blog/random-forest-classification-python). Choose a method based on your research question and the structure of your data, not because a model happens to be popular.

<h2>Data analysis and methods mentoring</h2>

Braincore offers mentoring on data analysis and research methods, including how to set up the evaluation of a forecasting model. We do not write theses on behalf of students. If you want to discuss your research data and analysis plan, use Braincore's consultation service to talk through the scope of the mentoring.

<a class="article-cta" href="/en/consultation">Discuss thesis forecasting mentoring</a>
