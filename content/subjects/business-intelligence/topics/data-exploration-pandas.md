---
id: data-exploration-pandas
title: Exploring and cleaning data with pandas
lang: en
minutes: 25
tags: [python, pandas, cleaning, visualization, outliers]
prereqs: [bi-data-warehouse]
---

## Learn

### Why explore first

Data in a warehouse is only useful if it is **understood and reliable**. Exploration shows the structure and quality of the data, finds missing or abnormal values, and reveals trends and correlations, before any modelling.

Kinds of variables: **numeric** (discrete or continuous, such as revenue), **categorical** (nominal or ordinal, such as region), and **temporal** (dates).

### First look with pandas

```python
import pandas as pd
data = pd.read_csv("ventes.csv")

data.head()                  # first rows
data.info()                  # rows, columns, types, non-null counts
data.describe()              # count, mean, std, min, quartiles, max
data.isnull().sum()          # missing values per column
data.isnull().mean() * 100   # percentage of missing values
```

### Cleaning

Cleaning does **not** include sentiment analysis. It deals with:

| Problem | Commands |
| --- | --- |
| Duplicates | `df.duplicated().sum()`, `df.drop_duplicates()` |
| Missing values, delete | `df.dropna()` (all rows with a missing value) |
| Missing values, fill | `df.fillna(0)`, `df['x'].fillna(df['x'].median())`, `df['x'].ffill()` |
| Outliers | detect with a boxplot or the IQR rule, then keep, correct or remove |
| Types | `df['date'] = pd.to_datetime(df['date'])` |

`ffill` fills a missing value with the **last known value** above it. In older pandas this was written `df.fillna(method='ffill')`, as in the exam. Recent versions removed that form, so use `df.ffill()`.

### Outliers

An **outlier** is a value far from most of the data. It can distort averages and models, but it can also be a real, important case (fraud, a big client). Do not delete automatically.

**IQR rule.** Let Q1 and Q3 be the 25 % and 75 % quartiles and IQR = Q3 - Q1. A value is suspect if it is above **Q3 + 1.5 × IQR** or below **Q1 - 1.5 × IQR**. This is what the whiskers of a boxplot show.

### A small worked example

Sales table with 7 rows (one duplicate):

| Region | Montant | Quantite |
| --- | --- | --- |
| Nord | 120 | 3 |
| Sud | 80 | 2 |
| Nord | (missing) | 2 |
| Est | 95 | (missing) |
| Sud | 80 | 2 |
| Nord | 5000 | 1 |
| Sud | 80 | 2 |

- `isnull().sum()` gives 1 missing in Montant and 1 in Quantite. Each is 14.3 % of the rows.
- `duplicated().sum()` is 2 (the rows "Sud 80 2" appear 3 times), so `drop_duplicates()` leaves 5 rows.
- `dropna()` on the 7 rows removes 2 rows and keeps 5.
- The 6 known Montant values are 120, 80, 95, 80, 5000, 80. Q1 = 80 and Q3 = 113.75, so IQR = 33.75 and the upper fence is 113.75 + 50.6 = **164.4**. The value **5000 is an outlier**. The mean is 909.2, which is a poor summary, while the median 87.5 is robust.
- `groupby('Region')['Montant'].sum()` gives Est 95, Nord 5120, Sud 240.

### Visualisation

```python
import matplotlib.pyplot as plt
import seaborn as sns

plt.hist(data['MontantVente'], bins=10)            # distribution
data['Region'].value_counts().plot(kind='bar')     # compare categories
plt.boxplot(data['MontantVente'])                  # outliers
sns.scatterplot(x='MontantVente', y='Quantite', data=data)   # relation
sns.heatmap(data.corr(numeric_only=True), annot=True)         # correlations
plt.show()
```

| Chart | Use |
| --- | --- |
| Histogram | Distribution of one numeric variable |
| Bar chart | Compare categories |
| Pie chart | Shares of a whole |
| Boxplot | Outliers and spread |
| Scatter plot | Relation between two numeric variables |
| Heatmap | Correlations between many variables |

Analysis can be **univariate** (one variable), **bivariate** (two) or **multivariate** (many). Good practice: choose the right chart, add titles and labels, avoid clutter, highlight what matters.

## Learn (beginner)

### Tidying a messy desk

Before you study, you tidy the desk. Throw away copies of the same sheet (duplicates). Fill in the blanks you can guess (missing values). Look at the odd stuff (outliers). Only then can you work.

### The robust middle

Six friends have pocket money 80, 80, 80, 95, 120 and 5000 dinars. The **mean** looks rich (909) because of one friend. The **median** (87.5) tells what a typical friend has. Outliers fool the mean, not the median.

### Which chart?

- How are the values spread out? Histogram.
- Which group is bigger? Bar chart.
- Are there strange values? Boxplot.
- Do two things move together? Scatter plot.

### Check yourself

What does `df.dropna()` do?

<details><summary>Answer</summary>

It removes all rows that contain missing values.

</details>

### In one sentence

Look at the data, count what is missing, remove duplicates, check strange values, and choose a chart that matches the question.

## Key points

- Explore with `head`, `info`, `describe`, `isnull().sum()`.
- Clean duplicates (`drop_duplicates`), missing values (`dropna`, `fillna`, `ffill`) and outliers.
- Outlier rule: beyond Q3 + 1.5 IQR or below Q1 - 1.5 IQR.
- Mean is sensitive to outliers, median is not.
- Charts: histogram (distribution), bar (categories), boxplot (outliers), scatter (relation), heatmap (correlation).

## Cards

Q: What does `df.drop_duplicates()` do?
A: It returns the DataFrame without duplicate rows.

Q: What does `df.dropna()` do?
A: It removes all rows that contain missing values.

Q: What does `ffill` do?
A: It fills missing values with the last known value above.

Q: How do you see the percentage of missing values per column?
A: `df.isnull().mean() * 100`.

Q: Which command gives count, mean, std, min, quartiles and max?
A: `df.describe()`.

Q: Which chart shows outliers?
A: The boxplot.

Q: Which command plots a histogram of the column revenu?
A: `plt.hist(data['revenu'])`.

Q: What is the IQR rule for outliers?
A: A value is an outlier if it is above Q3 + 1.5 × IQR or below Q1 - 1.5 × IQR, with IQR = Q3 - Q1.

Q: Why is the median better than the mean with outliers?
A: One extreme value moves the mean a lot but barely moves the median.

Q: What does a heatmap of `df.corr()` show?
A: The correlation between each pair of numeric variables.

## Quiz

### Which command deletes duplicates in a DataFrame?
- [ ] df.remove_duplicates()
- [ ] df.drop_double()
- [x] df.drop_duplicates()
- [ ] df.clean()
> That is the pandas name.

### Which command removes all rows with missing values?
- [ ] df.remove_null()
- [ ] df.drop_missing()
- [x] df.dropna()
- [ ] df.clear()
> dropna.

### What does the fill method ffill do?
- [ ] Fills with zeros
- [x] Fills with the last known value
- [ ] Deletes the rows
> Forward fill.

### Which is not part of data cleaning?
- [x] Sentiment analysis
- [ ] Handling missing values
- [ ] Removing duplicates
- [ ] Handling outliers
> Sentiment analysis is an analysis, not cleaning.

### Which chart for the distribution of one numeric variable?
- [ ] Pie chart
- [x] Histogram
- [ ] Heatmap
> A histogram shows how values are spread.

## Practice

1. Write the pandas code to load `ventes.csv`, drop duplicates, fill missing amounts with the median, and show the total amount by region as a bar chart.
   <details><summary>Solution</summary>

   ```python
   import pandas as pd
   import matplotlib.pyplot as plt
   data = pd.read_csv("ventes.csv").drop_duplicates()
   data['Montant'] = data['Montant'].fillna(data['Montant'].median())
   data.groupby('Region')['Montant'].sum().plot(kind='bar')
   plt.title("Total par région")
   plt.show()
   ```

   </details>

2. The values are 10, 12, 11, 13, 12, 60. Is 60 an outlier by the IQR rule?
   <details><summary>Solution</summary>

   Sorted: 10, 11, 12, 12, 13, 60. Q1 = 11.25 and Q3 = 12.75 (pandas, linear interpolation), so IQR = 1.5 and the upper fence is 12.75 + 2.25 = 15. 60 is above 15, so it is an outlier.

   </details>
