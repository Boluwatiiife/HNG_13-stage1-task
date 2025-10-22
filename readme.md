# 🧠 String Analyzer API

A **RESTful API** built with **Node.js**, **Express**, and **MongoDB** that analyzes strings, computes their linguistic and structural properties, and stores the results for retrieval, filtering, and deletion.

---

## 🚀 Overview

The String Analyzer API allows users to submit text strings and automatically computes several properties, including:

- **Character count**
- **Palindrome check**
- **Word count**
- **Unique characters**
- **Character frequency map**
- **SHA-256 hash** for identification

It also supports querying and filtering strings through **REST endpoints** or **natural language queries** (like “all single word palindromic strings”).

---

## ⚙️ Features

✅ Analyze and persist string properties

✅ Fetch specific string data

✅ Filter and query strings with flexible parameters

✅ **Natural Language Filtering** (e.g., “strings longer than 10 characters”)

✅ Delete analyzed strings

✅ **SHA-256** based unique identification

✅ **MongoDB** persistence

---

## 🧩 Technologies Used

| Stack                        | Description                            |
| :--------------------------- | :------------------------------------- |
| **Node.js**                  | JavaScript runtime environment         |
| **Express.js**               | Fast and minimal backend framework     |
| **MongoDB + Mongoose**       | Database for storing analyzed strings  |
| **Crypto**                   | For computing SHA-256 hash             |
| **Natural Language Parsing** | For interpreting plain English filters |

---
