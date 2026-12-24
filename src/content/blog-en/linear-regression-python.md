---
source: "regresi-linear-python"
title: "Linear Regression in Python and How to Read the Results"
seoTitle: "Linear Regression in Python: How to Read the Results"
description: "Linear regression in Python: work it out by hand, fit a multiple regression in statsmodels, then read coefficients, p-values, R-squared, VIF, and residuals."
keywords: "linear regression python, linear regression, multiple linear regression python, how to interpret linear regression results, statsmodels ols, multicollinearity vif"
excerpt: "Compute a linear regression by hand and in Python, then read coefficients, p-values, R-squared, VIF, and residuals on an example where the answer is already known."
coverAlt: "Scattered points with a regression line and the residual distance of each point"
ogImageAlt: "Scattered points with a regression line and the residual distance of each point"
---

You can run a linear regression in Python in one line with `statsmodels`, and the result is a line equation that estimates one number from others. What decides the quality of your thesis or report is how you read the result: how large the coefficients are, how wide their uncertainty ranges are, and whether the independent variables overlap with each other.

This article starts with a hand calculation on five data points, then moves to a multiple regression on 120 synthetic rows. Because we generated that data ourselves, the correct answer is known, and you can see when the regression gets it right and when it misleads you.

## The simple linear regression formula

Simple linear regression uses one independent variable. Its form is y = a + bx. The value b is the slope of the line, the change in y when x goes up by one unit, and a is the value of y when x equals zero.

Say a shop records its advertising spend and the number of sales over five weeks. The numbers are examples.

| Week | Advertising (million rupiah) | Sales (units) |
|---|---|---|
| 1 | 1 | 13 |
| 2 | 2 | 15 |
| 3 | 3 | 20 |
| 4 | 4 | 21 |
| 5 | 5 | 26 |

Mean advertising is 3 and mean sales is 19. For each week, multiply how far advertising is from its mean by how far sales is from its mean, then add them up: 12 + 4 + 0 + 2 + 14 = 32. The sum of squared advertising deviations is 4 + 1 + 0 + 1 + 4 = 10. The slope is 32 / 10 = 3.2 and the intercept is 19 - 3.2 x 3 = 9.4.

The equation becomes sales = 9.4 + 3.2 x advertising. On this data, each extra million rupiah of advertising goes with roughly 3.2 more units sold. The code below checks the calculation. The variable names are Indonesian: `iklan` is advertising and `penjualan` is sales.

```python
import numpy as np

iklan = np.array([1, 2, 3, 4, 5])
penjualan = np.array([13, 15, 20, 21, 26])

dx = iklan - iklan.mean()
dy = penjualan - penjualan.mean()
b = (dx * dy).sum() / (dx**2).sum()
a = penjualan.mean() - b * iklan.mean()
sisa = penjualan - (a + b * iklan)
r2 = 1 - (sisa**2).sum() / (dy**2).sum()
print(round(a, 2), round(b, 2), round(r2, 3))
```

The output is `9.4 3.2 0.966`. The last number is R-squared, covered below.

## Multiple linear regression with statsmodels

Multiple regression uses more than one independent variable. Install the packages first.

```bash
python -m pip install statsmodels scikit-learn
```

The sample data has 120 rows, with advertising (`iklan`) in millions of rupiah, discount (`diskon`) in percent, and visitors (`pengunjung`) as a head count. Sales (`penjualan`) come from the formula 20 + 3 x advertising + 0.8 x discount, plus random noise. The visitors column is deliberately made to follow advertising and is not used in the sales formula.

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf
from statsmodels.stats.outliers_influence import variance_inflation_factor

rng = np.random.default_rng(42)
n = 120
iklan = rng.uniform(1, 10, n)
diskon = rng.uniform(0, 30, n)
pengunjung = 100 * iklan + rng.normal(0, 40, n)
penjualan = 20 + 3 * iklan + 0.8 * diskon + rng.normal(0, 5, n)
data = pd.DataFrame(
    dict(iklan=iklan, diskon=diskon, pengunjung=pengunjung, penjualan=penjualan)
)

for rumus in [
    "penjualan ~ pengunjung",
    "penjualan ~ iklan + diskon + pengunjung",
    "penjualan ~ iklan + diskon",
]:
    hasil = smf.ols(rumus, data).fit()
    tabel = hasil.conf_int()
    tabel.columns = ["bawah", "atas"]
    tabel.insert(0, "koef", hasil.params)
    tabel["p"] = hasil.pvalues
    X = hasil.model.exog
    tabel["vif"] = [variance_inflation_factor(X, i) for i in range(X.shape[1])]
    print(rumus, "| R2 =", round(hasil.rsquared, 3))
    print(tabel.drop(index="Intercept").round(3).to_string())
```

For a full summary like the one SPSS gives you, call `print(hasil.summary())`. The table below summarizes the three models, run with Python 3.13.17 and statsmodels 0.15.0.

| Model | Variable | Coefficient | 95% range | p-value | VIF | R-squared |
|---|---|---|---|---|---|---|
| 1 | pengunjung | 0.031 | 0.024 to 0.037 | < 0.001 | 1.0 | 0.432 |
| 2 | iklan | 4.093 | 1.856 to 6.331 | < 0.001 | 37.6 | 0.834 |
| 2 | diskon | 0.837 | 0.737 to 0.938 | < 0.001 | 1.0 | 0.834 |
| 2 | pengunjung | -0.011 | -0.032 to 0.011 | 0.333 | 37.6 | 0.834 |
| 3 | iklan | 3.009 | 2.643 to 3.375 | < 0.001 | 1.0 | 0.832 |
| 3 | diskon | 0.833 | 0.733 to 0.933 | < 0.001 | 1.0 | 0.832 |

## How to read linear regression results

### Coefficients and their ranges

The discount coefficient of 0.833 in model 3 means that a one percent increase in discount goes with 0.833 more units sold, holding advertising fixed. Its 95 percent range is 0.733 to 0.933 and contains the true value of 0.8. Report each coefficient with its range, because the range tells readers how precise the estimate is.

Units also drive the size of a coefficient. A coefficient of 0.031 for visitors does not mean their effect is smaller than discount's, because one visitor and one percent of discount are different units.

### P-values

A small p-value shows that the data would be hard to explain if the true coefficient were zero. It does not measure the size of the effect and it does not prove cause and effect. Model 1 is an example. Visitors look highly significant, even though that column never entered the sales formula. It only rises when advertising rises. As soon as advertising is added in model 2, the p-value for visitors becomes 0.333.

### R-squared

R-squared shows the share of the variation in y that the model explains. Adding visitors to model 3 raises R-squared from 0.832 to 0.834, even though that variable is useless. Because R-squared on the training data never goes down when you add a variable, do not pick a model on this number alone.

The [NIST statistics handbook](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm) also warns that a high R-squared does not guarantee the model fits the data, and recommends residual plots as the main tool for checking.

## Checking for multicollinearity

Multicollinearity happens when the independent variables explain each other. In model 2, advertising and visitors carry almost the same information, so the regression struggles to split the effect between them. As a result, the visitors coefficient turns negative and the width of the advertising coefficient's range grows from about 0.7 to 4.5.

The usual measure is VIF. The cutoff differs between references. The [statsmodels documentation](https://www.statsmodels.org/stable/generated/statsmodels.stats.outliers_influence.variance_inflation_factor.html) mentions one recommendation: a value above 5 indicates that a variable is highly correlated with the other independent variables. State the cutoff you use and its source.

If VIF is high, decide which variable answers your research question and drop the others, as in model 3. If your goal is only prediction and the relationships between variables do not change, multicollinearity is less often a problem.

## Checking the residuals

A residual is the difference between the actual value and the prediction. Good residuals are scattered randomly around zero. A regular pattern means there is a relationship the model has not captured.

A simple example is the data y = x squared for x from 1 to 10. The relationship clearly curves, yet a straight line still gets an R-squared of 0.950.

```python
from sklearn.linear_model import LinearRegression

x = np.arange(1, 11).reshape(-1, 1)
y = x.ravel() ** 2
garis = LinearRegression().fit(x, y)
print(round(garis.score(x, y), 3))
print((y - garis.predict(x)).round().astype(int))
```

The residuals are `[12 4 -2 -6 -8 -8 -6 -2 4 12]`, positive at both ends and negative in the middle. A U-shaped pattern like that is obvious on a plot, while R-squared hides it.

For your own data, plot the residuals against the predicted values. If the spread widens like a funnel, the residual variance is not constant. If the data is ordered in time and neighboring residuals look alike, consider a time series method like the one in the [ARIMA forecasting example](/en/blog/arima-forecasting-python).

## Testing predictive performance

If you use regression to predict, measure its error on data that was not used to train the model. Compare it with the simplest possible guess, which always answers the mean.

```python
from sklearn.dummy import DummyRegressor
from sklearn.model_selection import KFold, cross_val_score

X, y = data[["iklan", "diskon"]], data["penjualan"]
cv = KFold(n_splits=5, shuffle=True, random_state=42)
for nama, model in {"rata-rata": DummyRegressor(), "regresi": LinearRegression()}.items():
    skor = cross_val_score(model, X, y, cv=cv, scoring="neg_mean_absolute_error")
    print(nama, round(-skor.mean(), 2))
```

On the sample data, the mean guess (`rata-rata`) is off by 10.04 units and the regression (`regresi`) by 4.00 units. Readers of a report understand these two numbers more easily than R-squared, because they are in the same unit as sales.

## What to write in your results chapter

- The full regression equation, with the unit of every variable
- Coefficients, 95 percent ranges, and p-values
- The VIF of each independent variable, with the cutoff you used
- A residual plot and an explanation of its pattern
- Prediction error compared with the mean guess, if your goal is prediction

If the variable you want to predict is a category, for example pass or fail, linear regression is not the right choice. Start with the [classification example using Random Forest](/en/blog/random-forest-classification-python). To discuss your variable design or results that look odd, you can book a [Braincore consultation](/en/consultation) by chat or video call.
