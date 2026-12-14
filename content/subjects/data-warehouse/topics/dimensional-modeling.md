---
id: dimensional-modeling
title: Dimensional modelling
lang: en
minutes: 40
tags: [fact, dimension, hierarchy, star-schema, snowflake, constellation, golfarelli]
---

## Learn

### Why not the entity-relationship model

The E/A model suits OLTP. It removes redundancy through normalisation, but it is complex, needs many joins, has no history, and is unfit for analysis. The **multidimensional model** is built for analysing a big database with few joins. It does **not** normalise to the maximum. It sees the analysed subject as a point in a space with several dimensions.

Three levels of abstraction: **conceptual** (needs of the decision makers), **logical** (analysis and storage mode), **physical** (loading and optimisation).

### Fact and fact table

A **fact** is what we want to analyse, the centre of decision interest. Example: to analyse the agencies of a car-rental company, the fact is *Rental*. It groups numeric **measures**: numeric, cumulative indicators with aggregation functions.

Three kinds of measures:

| Kind | Meaning | Example |
| --- | --- | --- |
| **Additive** | can be summed along all dimensions | quantity sold, revenue, profit = sale amount - cost |
| **Semi-additive** | summable along some dimensions only | stock level, bank balance (not summable over time), number of contacts |
| **Non-additive** | not summable along any dimension | unit price |

The **fact table** is the main table. Its primary key is a **composite key** made of the keys of the dimension tables. It holds the measure values and the keys to the dimensions, and expresses an (n, m) relation between the dimensions. It usually has many rows and few columns.

### Dimension and dimension table

A **dimension** is an axis of analysis along which measures are viewed. A dimension table has a unique primary key (a component of the fact table key) and attributes, usually few rows and many columns. **Weak attributes** are descriptors not used for grouping, such as the name of an agency next to its code.

### Hierarchies and granularity

A **hierarchy** orders the parameters of a dimension from the finest granularity to the most general. Examples: time `day < month < year`, geography `street < city < state < country`, product `product < category < brand`. The top level is often called **All**.

The **grain** (granularity) is the level at which a dimension is selected: day, month, quarter or year for time, or city, region and country for territory.

### The three schemas

**Star schema.** One fact table with measures and several dimension tables with no links between them. Dimension tables are denormalised.

- Advantages: few joins, good performance, easy navigation, easy aggregates.
- Drawbacks: redundancy in the dimensions, and not every dimension concerns every measure.

**Snowflake schema.** A star whose dimensions are decomposed into sub-hierarchies (normalised). Only one hierarchy level per dimension table, and the lowest level connects to the fact table. It is used when dimensions are huge (millions of rows, one-to-1000 relations).

- Advantages: formalises the hierarchy, simpler maintenance, less redundancy.
- Drawbacks: more complex and harder to read, expensive navigation with many joins, very costly loading.

**Constellation schema.** Several stars (several fact tables) that **share dimensions**, for example purchases and sales sharing Product and Period. It makes correlations between subjects easy and allows shared dimensions.

### Golfarelli notation

A graphical formalism. The fact is a box with its measures and the dimensions are attached to it. Each hierarchy is a path of parameters ending in All, and weak attributes are drawn separately.

### Worked exercises from the course

**Consultations.** Tables PERSON(idPerson, name, tel, address, sex), DOCTOR(idMed, tel, address, speciality), CONSULTATION(idMed, idPerson, idDate, price). The fact table is CONSULTATION. Measures: price and the number of consultations (nb_consult). Three dimensions: Doctor, Person, Date. The Date hierarchy is `date < weekday < month < quarter < year < All`.

**Sales.** CLIENT(id-client, region, city, country, department), PRODUCT(id-prod, category, unit-cost, supplier, unit-price, name), TIME(id-tps, day, month, quarter, year), SALE(id-prod, id-tps, id-client, sale-price, delivery-cost). Fact: SALE. Dimensions: CLIENT, PRODUCT, TIME. Client hierarchy: `id-client < city < department < region < country`. Time: `id-tps < month < quarter < year`. The attribute month-name is weak.

**Disposable tableware data mart.** Fact: sales of items. Dimensions: Time (month, quarter, year), Distribution place (brand, type by surface, postal code, city, department, region) and Item type. Measures: quantity and revenue.

<figure class="fig">
<svg viewBox="0 0 340 315" role="img" aria-label="Star schema: the sales fact and its three dimensions">
<path class="f-line" d="M86,61 L120,121 M254,77 L220,121 M170,194 V238"/>
<rect class="f-a" x="6" y="4" width="160" height="57" rx="6"/>
<text class="f-b" x="86" y="28.0">Article</text>
<text class="f-xs f-ink" x="86" y="48.0">type_article</text>
<rect class="f-a" x="174" y="4" width="160" height="73" rx="6"/>
<text class="f-b" x="254" y="28.0">Temps</text>
<text class="f-xs f-ink" x="254" y="48.0">mois, trimestre,</text>
<text class="f-xs f-ink" x="254" y="64.0">annee</text>
<rect class="f-g" x="20" y="121" width="300" height="73" rx="6"/>
<text class="f-b" x="170" y="145.0">Sales fact</text>
<text class="f-xs f-ink" x="170" y="165.0">id_article, id_temps, id_lieu,</text>
<text class="f-xs f-ink" x="170" y="181.0">quantite, chiffre_affaire</text>
<rect class="f-a" x="20" y="238" width="300" height="73" rx="6"/>
<text class="f-b" x="170" y="262.0">Lieu</text>
<text class="f-xs f-ink" x="170" y="282.0">enseigne, type, code_postal, ville,</text>
<text class="f-xs f-ink" x="170" y="298.0">departement, region</text>
</svg>
</figure>

**Salaries.** Fact table Employee, one fact: salary. Three dimensions: Age (by year or by decade), Education (level reached or last diploma) and Place (city < department < region < country). The best schema is a snowflake, because each dimension has explicit hierarchies.

**Fast food.** Facts: quantity and profit by day, restaurant and food. Time hierarchy day < week < month < year. Restaurants group by city then country. In a snowflake the time and place hierarchies become separate tables. To also count the number of orders per day and restaurant, add a second fact table, which gives a constellation sharing Time and Restaurant.

**Shoe shop (Chausseria).** The number of pairs sold by MONTH, YEAR, STORE and MODEL. Because month and year form a hierarchy, the model obtained is a **snowflake**. Adding Gender, Size and Colour creates new dimensions.

## Learn (beginner)

### The cube of sales

Imagine a Rubik's cube. One side is Product, another is Time and another is Store. Each small square holds a number: the sales of that product, in that month, in that store. The numbers are the **measures** and the sides are the **dimensions**. The cube is the **fact table**.

### Which numbers can you add?

- Quantity sold: add over days, shops, products. Fine. (additive)
- Bank balance: add over accounts, fine, but adding Monday and Tuesday gives nonsense. (semi-additive)
- Unit price: adding prices makes no sense at all. (non-additive)

### Star, snowflake, constellation

- **Star:** a fact in the middle and each dimension as one flat table around it.
- **Snowflake:** the same, but dimensions split further, like branches. Neater but more joins.
- **Constellation:** several stars sharing some arms.

### Hierarchy

Zoom levels on a map: street, city, region, country. Roll-up zooms out and drill-down zooms in.

### Check yourself

What is a measure?

<details><summary>Answer</summary>

A numeric, cumulative analysis indicator, with aggregation functions.

</details>

### In one sentence

Dimensional modelling puts numeric measures in a fact table and describes them with dimension tables arranged in hierarchies, as a star, a snowflake or a constellation.

## Key points

- Fact table: composite key plus measures. Dimension tables: key plus attributes and hierarchies.
- Measures: additive, semi-additive, non-additive.
- Star: denormalised dimensions, few joins. Snowflake: normalised dimensions, more joins. Constellation: shared dimensions.
- Hierarchy: finest to most general, ends with All.
- Weak attributes describe but do not group.

## Cards

Q: What is a fact?
A: The subject of analysis, the centre of decision interest, with numeric measures.

Q: What is a measure?
A: A numeric, cumulative analysis indicator, with aggregation functions.

Q: Additive, semi-additive and non-additive measures?
A: Additive can be summed along all dimensions, semi-additive along some only (stock levels), non-additive along none (unit price).

Q: What is the primary key of a fact table?
A: A composite key made of the primary keys of the dimension tables.

Q: What does a dimension table typically look like?
A: A unique key and many attributes, with few rows.

Q: What is a weak attribute?
A: A descriptor that is not used for grouping, such as an agency name next to its code.

Q: What is a hierarchy in a dimension?
A: An order of the parameters from the finest granularity to the most general, for example day < month < year.

Q: What is granularity?
A: The level at which a dimension is selected, such as day or month.

Q: Advantages of the star schema?
A: Few joins, good performance, easy navigation, easy aggregates.

Q: Disadvantages of the star schema?
A: Redundancy in the dimensions.

Q: When is a snowflake used?
A: When dimensions are very large, to normalise them into sub-hierarchies.

Q: Drawbacks of the snowflake?
A: More joins, harder reading, costly loading and navigation.

Q: What is a constellation schema?
A: Several fact tables sharing dimensions.

Q: What is the difference between E/A and multidimensional modelling?
A: E/A normalises for transactions and has many joins. The multidimensional model denormalises for analysis and has few joins.

## Quiz

### Unit price is...
- [ ] Additive
- [ ] Semi-additive
- [x] Non-additive
> Adding prices along any dimension gives a meaningless number.

### Which schema has dimensions normalised into sub-hierarchies?
- [ ] Star
- [x] Snowflake
- [ ] Constellation
> It trades more joins for less redundancy.

### Stock level over time is...
- [ ] Additive
- [x] Semi-additive
- [ ] Non-additive
> You can add stocks over warehouses but not over days.

## Practice

1. Tables CLIENT(id-client, region, city, country, department), PRODUCT(id-prod, category, unit-cost, supplier, unit-price, name), TIME(id-tps, day, month, quarter, year), SALE(id-prod, id-tps, id-client, sale-price, delivery-cost). Give the fact, the dimensions, and the hierarchy of Client and Time.
   <details><summary>Solution</summary>

   Fact: SALE, with measures sale-price and delivery-cost. Dimensions: CLIENT, PRODUCT and TIME. Client hierarchy: id-client < city < department < region < country. Time hierarchy: day < month < quarter < year.

   </details>

2. A fast-food company analyses quantity and profit by day, restaurant and food. Design a star schema and say how to also count orders per day and restaurant.
   <details><summary>Solution</summary>

   Fact table SALES(id_day, id_restaurant, id_food, quantity, profit). Dimensions: DAY (day, week, month, year), RESTAURANT (name, city, country) and FOOD. To count orders, add a second fact table ORDERS(id_day, id_restaurant, nb_orders) that shares DAY and RESTAURANT. The result is a constellation.

   </details>

3. Why is the shoe shop model "month and year as one hierarchy" a snowflake?
   <details><summary>Solution</summary>

   Because the time dimension is split into linked tables (MONTH to YEAR) to show the hierarchy explicitly, instead of one flat dimension table. Splitting a dimension into hierarchy tables is what makes a snowflake.

   </details>
