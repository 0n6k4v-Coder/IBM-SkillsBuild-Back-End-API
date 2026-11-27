# **Implement the Back End in Node.js to Interact with a Public API**

## **Capstone Project Overview**

### **Project Description**

Welcome to **Implement the Back End in Node.js to Interact with a Public API**!

In this capstone project, you will extend the existing **Create a Web Page Using Basic HTML, CSS, and JavaScript** project by replacing its local JSON data with data from the **REST Countries API**.

You will:

- Build a back-end server using Node.js.
- Connect the front-end application to the Node.js server.
- Integrate the REST Countries API to retrieve country data and images.
- Maintain the existing front-end functionality.
- Apply the Model-View-Controller (MVC) architecture and RESTful API concepts.

**Project Purpose**

Gain hands-on experience building a Node.js back end, integrating public APIs, and understanding MVC architecture and RESTful APIs.

**Note:** This project depends on the third-party REST Countries API for country data and images. The API may experience downtime or service disruptions beyond your control.

#### **Prerequisite learning**

This project is based on the knowledge and skills you acquired in these modules:

- Back-End APIs
- Server-Side Programming
- File and Data Streams

#### **Skills summary**

After completing this capstone project, you should be able to:

- Analyze the application requirements 
- Analyze how to implement the components of the application architecture
- Create an HTTP server using Node.js 
- Apply file handling in Node.js to send the requested file in the response
- Create an API service and add routes to consume the API at the front end
- Analyze the public API endpoints and consume the responses from the API
- Perform error handling and send error messages in response from an API in Node.js
- Add your project to a Git repository

#### **Employability skills**

**Requirement Analysis**

- Analyze the project description and identify the application’s required functionality.

**Analytical Thinking**

- Analyze the application architecture and each component’s responsibilities.
- Examine the JSON structure returned by the REST Countries API and adapt the application to use it as the data source.

**Problem Solving**

- Determine how to modify the Country Explorer application to implement the required architecture and functionality.

**Attention to Detail**

- Identify differences between the local `data.js` structure and the API response.
- Handle different error scenarios with appropriate error messages.
- Ensure the server correctly serves all required static files.

**Critical Thinking**

- Evaluate the application architecture and component functionality.
- Identify potential issues and make informed decisions to improve error handling and scalability.

#### **Development environment**

Before you begin the project, you should have setup the following on your computer:

- [Visual Studio Code (VS Code)](https://code.visualstudio.com/Download)
- [Node.js](https://nodejs.org/en/download)
- [GIT for version management](https://git-scm.com/install/)

---

### **How Will You Be Assessed?**

You will complete the project step by step and demonstrate your understanding of back-end development.

1. **Step-by-step activities:** Complete the activities in each step to demonstrate your knowledge. You will receive feedback and can retry incorrect answers.
2. **Final assessment:** Complete a 10-question assessment to demonstrate your knowledge and skills. You must score at least **80%** to pass. You can retry if needed.

### **Steps to Complete**

As a web developer, you will build a Node.js application using the MVC architecture. The Node.js server will handle both front-end and back-end functionality, using the front end from the **Create a Web Page Using Basic HTML, CSS, and JavaScript** project.

Follow these steps:

1. Identify the functional requirements.
2. Identify the application architecture and its design elements.
3. Build the application:
   - **Task 1:** Set up the project.
   - **Task 2:** Create a server.
   - **Task 3:** Host the application on the Node.js server.
   - **Task 4:** Create a service to retrieve data from the API.
   - **Task 5:** Update the front end to interact with the server.
4. Test the application.
5. Add the project files to a Git repository.
6. Complete the final assessment.

#### **Estimated duration**

3 hours

<div align="center">
  <h1 style="border-bottom: none;">It’s Time to Start Your Project!</h1>
</div>

---

## **Step 1: Identify The Elements of The Application's Design**

You’re building **Country Explorer**, a web app that shows country information.

![alt text](image.png)

**Current features:**
- Countries displayed as cards
- “Show More” button to load more countries
- Filters by Country Name, Region, and Population (results update instantly)
- Input validation
- Clicking a card opens a Details page
- Back button returns to the main page

Right now the app uses a small local file (`data.js`) with only 27 countries.

### Your Task
Replace the local data with the **REST Countries API** (which has 200+ countries) and host the app with a **Node.js server**.

**What you need to do:**        
[ ] Create a Node.js server that runs at `http://localhost:3000`        
[ ] Serve the HTML, CSS, and JS files through the Node.js server        
[ ] Fetch country data from the REST Countries API instead of `data.js`

---

## **Step 2: Identify the Application Design Elements**

A key part of application design is its architecture.

### **Architecture Overview**

![alt text](image-1.png)

**View**  
Serves static files (HTML, CSS, JS, images) to the browser.  
→ Displays `index.html` (main page) or `detail.html` (details page).

**Node.js Server**  
Entry point of the app.  
→ Listens for requests on port 3000 (`http://localhost:3000`).

**Controller**  
Handles routing and user requests:
- `/` → Main page
- `/detail.html` → Details page
- `/countries` → Fetches data from the REST Countries API

**Service**  
Makes the actual HTTPS GET request to the REST Countries API (with query parameters).

**Model**  
The REST Countries API itself (it provides and structures the data).

### **Project Dependencies**

| Dependency   | Purpose                                                     |
| ------------ | ----------------------------------------------------------- |
| HTTP module  | To create HTTP server that listens at port 3000             |
| HTTPS module | To send HTTPS GET request to the REST Countries API         |
| FS module    | To read index.html or detail.html and send them as response |
| Path module  | To work with file paths and URLs                            |

### REST Countries API – JSON Structure

The REST Countries API provides data for 200+ countries (with 41 fields each).  
You can use query parameters to request only the fields you need (see the “Filter Response” section in the docs).

**Important:**  
The JSON structure returned by the API is slightly different from the structure used in the old `data.js` file.

### **Fields That Are the Same**

| Field name   | Description                                                                                 | JSON key             | Data type |
| ------------ | ------------------------------------------------------------------------------------------- | -------------------- | --------- |
| `name`       | Contains the country name. Use `country.name.official` to display it.                       | `country.name`       | object    |
| `subregion`  | Contains the UN demographic subregion.                                                      | `country.subregion`  | string    |
| `region`     | Contains the UN demographic region.                                                         | `country.region`     | string    |
| `population` | Contains the country's population.                                                          | `country.population` | number    |
| `flags`      | Contains the paths to SVG and PNG flag images. Use `country.flags.svg` to display the flag. | `country.flags`      | object    |

![alt text](image-2.png)

### **Fields That Are Different**

| Field name   | Description                                                                                                                                                                                                                                                                                    | JSON key             | Data type |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------- |
| `currencies` | Contains the country's currencies. Each currency code has a name and symbol. Get the currency code first, then use `country.currencies[currency_code].name` to get the currency name. If there are multiple currencies, display them as a comma-separated list or display only the first one.  | `country.currencies` | object    |
| `capital`    | Contains the names of the capital cities. Use `country.capital[i]` to get a capital name. If there are multiple capitals, display them as a comma-separated list or display only the first one.                                                                                                | `country.capital`    | array     |
| `languages`  | Contains the country's languages. Each language code corresponds to a language name. Get the language code first, then use `country.languages[language_code]` to get the language name. If there are multiple languages, display them as a comma-separated list or display only the first one. | `country.languages`  | object    |

![alt text](image-3.png)

> The data values returned by REST Countries API are not exactly the same as the data in data.js. Focus on the JSON structure of the data to complete the project. The data provided by the public API is maintained by REST Countries(opens in a new tab).

---

## **Step 3: Build the application**

Let’s understand how you will work on the existing Country Explorer application and make changes to implement the required functionality.

### **Introduction**

You will build the application in two phases.

1. Host the application using Node.js but continue to use the data from “data.js”.
2. Change the data source to REST Countries API. 

Select START to follow the phases for completing the project.

#### **Step 1**

**Phase 1**

![alt text](image-4.png)

**Host the application using Node.js**

In this phase, you will create a Node.js server that will listen on port 3000 for all HTTP requests. 

You will create the following functions:

- **handleRequest():** handleRequest() will handle the incoming requests for the Main page (index.html) and Details page (detail.html) by defining the routes for both pages. 
- **readAndServer():** handleRequest() will call the readAndServe() function to read the files related to the requested web page (Main page or Details page) and send them as response through the Node.js server. 
- **getContentType():** readAndServe() uses the getContentType() function to determine the type of content based on the file extension. This content type is used to set the correct “Content-Type” in the response header for the requested file.

#### **Step 2**

**Phase 2**

![alt text](image-5.png)

**Change the data source to REST Countries API**

In this phase, you will create a service to make an HTTPS request to fetch the data from the REST Countries API and use it in the script.js file to display the country cards. 

You will work with the following functions:

- **fetchCountries():** It will make an HTTPS GET request to the REST Countries API to fetch the data for Country Explorer. 
- **handleRequest():** It will define a new route, “/countries”, that will call the fetchCountries() function to get the countries data.

Once the functionality at the back end is working, you will modify the front end to fetch the data using the “/countries” route. You will also make modifications to align the web page with the new JSON structure from the API.

#### **Summary**
Building the application in phases helps to ensure that the front-end functionality does not change. 

Review the instructions and perform the tasks to complete is each phase.

> **Note:** Keep this module open while you write your code so you can read the instructions and keep checking your progress.

---

### **Task 1: Set up the project**

The first task in building your web application is to set up the project by creating the required JS files, initializing the Node.js project, and installing the required NPM packages.

#### **Create the Project Structure**

Follow these steps:

1. Create a new folder named `COUNTRY_EXPLORER_REST_API` on your computer.
2. Copy all files and folders from the previous `COUNTRY_EXPLORER` project into the new folder:
   - `index.html`
   - `script.js`
   - `detail.html`
   - `detail.js`
   - `style.css`
   - `data.js`
   - `assets/`

**Note:** Copy the files. Do not move or delete the originals.\
3. Open `COUNTRY_EXPLORER_REST_API` in VS Code using **File → Open Folder**.\
4. Create these three new files:

- `server.js`
- `controller.js`
- `countries-services.js`

![alt text](image-6.png)

#### **Initialize the Node.js Project**

Follow these steps to initialize your project:

1. Open the VS Code terminal from **View → Terminal**.
2. Navigate to the `COUNTRY_EXPLORER_REST_API` folder.
3. Run the command:
   ```
   npm init
   ```
4. Enter a project description, such as `Country Explorer Node.js Application`.
5. Set the entry point to `server.js`.

The `package.json` file will be created in the `COUNTRY_EXPLORER_REST_API` folder.

#### **Install the Nodemon Package**

Nodemon automatically restarts the Node.js server when it detects file changes, so you don't need to restart it manually.

Follow these steps:

1. Open the VS Code terminal from **View → Terminal**.
2. Navigate to the `COUNTRY_EXPLORER_REST_API` folder.
3. Run this command:
   ```
   npm install -g nodemon
   ```
4. In `package.json`, update the `start` script:
   ```
   "scripts": {
     "start": "nodemon server.js -e ejs,js,css,html,jpg,png,scss"
   }
   ```

![alt text](image-7.png)

You can now start the application using either command:
- `nodemon server.js` – Automatically restarts the server when files change.
- `node server.js` – Starts the server but requires manual restarts after file changes.

> **Important**     
> - Make sure you complete the task correctly so you can be successful in the next task.      
> - If you encounter any errors, please revisit and follow the steps for this task before moving on.

### **Task 2: Create a server**

Now you need to create a server. In "server.js", ensure you include the following code:

1. Import the required dependencies, such as the HTTP module.
2. Create the server object using the built-in "http" module.
3. Send "Welcome to Country Explorer" as the response.
4. Listen for requests on port 3000.

**Need a refresher?**
Refer to the Event-driven web server in Node.js page in the module, File and Data Streams, to refresh how to create an HTTP server in Node.js.

### **Task 3: Host the Application on the Node.js Server**

In this task, you will implement three functions in `controller.js`:

- `handleRequest()`
- `getContentType()`
- `readAndServe()`

Before starting, import the `fs` and `path` modules.

#### **1. handleRequest()**

This function handles incoming requests from the Node.js server. It takes two parameters: `req` and `res`.

Follow this logic:

1. Set `filePath` to `"." + req.url`.
2. If `filePath` is `"./"`, change it to `"./index.html"`.
3. If `filePath` starts with `"./detail.html"`, set it to `"./detail.html"`.
4. Get the file extension using `path.extname(filePath)`.
5. If the extension exists, call `readAndServe(filePath, extname, res)`.
6. Export the `handleRequest()` function.

In `server.js`, import `controller.js` and pass `handleRequest()` as the callback to `http.createServer()`.

#### **2. getContentType()**

This function determines the response content type based on the file extension.

| File type  | Extension | Content type       |
| ---------- | --------- | ------------------ |
| HTML       | `.html`   | `text/html`        |
| JavaScript | `.js`     | `text/javascript`  |
| CSS        | `.css`    | `text/css`         |
| PNG image  | `.png`    | `image/png`        |
| SVG image  | `.svg`    | `image/svg+xml`    |
| JSON       | `.json`   | `application/json` |

The function takes the file extension as a parameter and returns the matching content type.

#### **3. readAndServe()**

This function reads the requested file and sends it to the browser. It takes three parameters:

- `filePath`: Path of the requested file.
- `extname`: File extension.
- `res`: HTTP response object.

Follow this logic:

1. Decode the file path using `decodeURIComponent()` to handle spaces in file names.
   ```
   filePath = decodeURIComponent(filePath);
   ```
2. Check whether the file exists. If it does not:
   - Set status code to `404`.
   - Set `Content-Type` to `text/plain`.
   - Send `"File not found"`.
   - End the response.
   ```
   if (!fs.existsSync(filePath)) {
     res.writeHead(404, { "Content-Type": "text/plain" });
     res.end("File not found");
   }
   ```
3. Read the file asynchronously using `fs.readFile()`.
4. If an error occurs:
   - Set status code to `500`.
   - Set `Content-Type` to `text/plain`.
   - Send the error code in the response.
   - End the response.
5. If the file is read successfully:
   - Get the content type using `getContentType(extname)`.
   - Set status code to `200`.
   - Set the `Content-Type` header.
   - Send the file content and end the response.
   ```
   fs.readFile(filePath, function (error, content) {
     if (error) {
       res.writeHead(500, { "Content-Type": "text/plain" });
       res.end("Server error: " + error.code);
     } else {
       let contentType = getContentType(extname);
       res.writeHead(200, { "Content-Type": contentType });
       res.end(content, "utf-8");
     }
   });
   ```

**Note:** The `utf-8` encoding ensures that special characters are displayed correctly in the response.

---

### **Task 4: Implement the service to get data from the API**

- In this task, you will implement the function `fetchCountries()` in the `countries-services.js` file to get data from the REST Countries API.
- You will also modify the `handleRequest()` function to call `fetchCountries()` when data is requested.

#### **Create fetchCountries()**

This function is used by `handleRequest()` to get country data. It uses a Promise to return the data object when the HTTPS GET request is successful.

Promises provide a structured and readable way to handle asynchronous operations, such as fetching data from an API.

Before you begin, import the `https` module in the `countries-services.js` file.

Use the following endpoint to fetch data from the REST Countries API:

`https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,languages,region,subregion,population&fullText=True`

Here is an example implementation of the `fetchCountries()` function. You can define a similar function in the `countries-services.js` file.

```
function fetchCountries() {

   return new Promise(function(resolve, reject) {

       const API_URL = "https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,languages,region,subregion,population&fullText=True";

       let req = https.get(API_URL, function(res) {

         let data = "";

         // A chunk of data has been received.
         res.on("data", function(chunk) {
           data += chunk;
         });

         // The whole response has been received.
         res.on("end", function() {
            countriesData = JSON.parse(data);
            resolve(countriesData);
         });

       });

       // Handle errors in the request
       req.on("error", function(error) {
          reject(error);
       });

       req.end();
   });
}
```

After defining the function, export `fetchCountries()` for use in the `controller.js` file.

#### **Modify handleRequest()**

In the `controller.js` file, import the `countries-services.js` file before calling the `fetchCountries()` function.

In the `handleRequest()` function, add another condition for the `./countries` route after the `./detail.html` route. This route will be requested from the `script.js` file when it runs in the browser.

Consider the following pseudo-code for calling `fetchCountries()` to handle the `./countries` route:

1. **IF** the requested `filePath` is `./countries` and the request method is `GET`:

   1.1. Call the `fetchCountries()` function and define the resolve and reject callbacks.

   1.2. **Define the resolve callback:**
   - **IF** `fetchCountries()` returns data successfully:
     - 1.2.1.1. Set the response status code to `200 (OK)`.
     - 1.2.1.2. Set the response content type to JSON.
     - 1.2.1.3. Send the fetched data as a JSON string in the response body.
   - **ELSE IF** `fetchCountries()` returns `null`:
     - 1.2.2.1. Set the response status code to `500 (Internal Server Error)`.
     - 1.2.2.2. Send an error message indicating `"Response data is null"` in the response body.

   1.3. **Define the reject callback:**
   - 1.3.1. Log the error to the console.
   - 1.3.2. Set the response status code to `500 (Internal Server Error)`.
   - 1.3.3. Send an error message indicating `"Failed to fetch data"` in the response body.
2. **END IF**

---

### **Task 5: Update the front-end to interact with the server**

In this task, you will implement the functions “fetchData()”, “getFormattedCurrencies()”, and “getFormattedLanguages()” in “script.js” to complete phase 2 of this project.

#### **fetchData()**

This function is used to fetch data from the Node.js server using the `/countries` service. It receives a Promise as a response from the server.

Here is an example implementation of the `fetchData()` function. You can define a similar function in the `script.js` file.

**Example implementation:**

```
function fetchData() {
  return fetch("/countries")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("HTTP error! Status:", response.status);
      }

      return response.json();
    })
    .catch(function (error) {
      console.error("Error fetching countries data");
      throw error; // Propagate the error further
    });
}
```

**Modify the page load event listener**

- Call `fetchData()` when the page loads.
- Call `populateCountryCards()` only when the Promise from `fetchData()` is successfully resolved.

```
fetchData().then(function(data) {
    populateCountryCards(data);
});
```

#### **getFormattedCurrencies()**

This function is used to create a comma-separated string of currencies because one country may have more than one currency.

Before passing currency data to the Details page, implement the `getFormattedCurrencies(currencies)` function.

**Steps:**
1. Use `Object.keys(currencies)` to get an array of currency codes.
2. Loop through the currency codes.
3. Get each currency name using `currencies[currency_code].name`.
4. Combine the currency names into a comma-separated string.

**Example JSON structure of Cambodia's currencies:**
```
{
  "currencies": {
    "KHR": {
      "name": "Cambodian riel",
      "symbol": "៛"
    },
    "USD": {
      "name": "United States dollar",
      "symbol": "$"
    }
  }
}
```

**Expected result:**
```
Cambodian riel, United States dollar
```

#### **getFormattedLanguages()**

This function is used to create a comma-separated string of languages because one country may have more than one language.

Before passing language data to the Details page, implement the `getFormattedLanguages(languages)` function.

**Steps:**
1. Use `Object.keys(languages)` to get an array of language codes.
2. Loop through the language codes array.
3. Get each language using `languages[language_code]`.
4. Combine the languages into a comma-separated string.

**Example JSON structure of Jersey's languages:**
```
{
  "languages": {
    "eng": "English",
    "fra": "French",
    "nrf": "Jèrriais"
  }
}
```

**Expected result:**
```
English, French, Jèrriais
```

---

## **Step 4: Test the application**

Once you have built your application, verify the intended functionality by running a few tests.

Perform the following actions in the sequence specified here. If you implemented each one correctly, you should observe the expected outcome of each action.

> **Note**      
> If at any time you do not get the expected outcome, you need to go back and fix the code in your application. You should not move to the next step until everything is implemented correctly per the following table.

| S. no. | Action                                                                                 | Expected outcome                                                                                                                                                                                                             |
| ------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1      | When the Main page initially loads.                                                    | Twelve country cards are displayed. The Show More button is visible.                                                                                                                                                         |
| 2      | Enter `#` in the Country Name field.                                                   | The displayed country cards do not change, and a suitable error message is shown to indicate invalid input.                                                                                                                  |
| 3      | Clear the Country Name, and enter `1500000001` in the Population field.                | The displayed country cards do not change, and a suitable error message is shown to indicate invalid input.                                                                                                                  |
| 4      | Clear the Population field and enter `island` in the Country Name field.               | Twelve country cards are displayed. The Show More button is visible.                                                                                                                                                         |
| 5      | Select the Show More button.                                                           | Nine more country cards are displayed. The Show More button is hidden.                                                                                                                                                       |
| 6      | Select `Europe` in the Region field.                                                   | The number of country cards is reduced to two. The Show More button is hidden.                                                                                                                                               |
| 7      | Select `America` in the Region field.                                                  | The number of country cards increases to six. The Show More button is hidden.                                                                                                                                                |
| 8      | Clear the Country Name and Region fields, and enter `5000000` in the Population field. | Twelve country cards are displayed. The Show More button is visible.                                                                                                                                                         |
| 9      | Change the population to `120000000`.                                                  | Eleven country cards are displayed. The Show More button is hidden.                                                                                                                                                          |
| 10     | Enter `Democratic Republic` in the Country Name field.                                 | No country cards are displayed, and a suitable message is shown to indicate that no countries match the filter criteria.                                                                                                     |
| 11     | Clear the Population field.                                                            | Eight country cards are displayed. The Show More button is hidden.                                                                                                                                                           |
| 12     | Select the country card for `Democratic Republic of São Tomé and Príncipe`.            | The application redirects to the Details page. The country name with special characters is displayed correctly on both the Main page and Details page.                                                                       |
| 13     | Select the Back button.                                                                | The application redirects to the Main page.                                                                                                                                                                                  |
| 14     | Select the Show More button.                                                           | Ten more country cards are added. The Show More button is visible.                                                                                                                                                           |
| 15     | Select the Cook Islands country card.                                                  | The Details page opens for Cook Islands. The currencies and languages are displayed correctly as comma-separated lists: **Currencies:** Cook Islands dollar, New Zealand dollar. **Languages:** English, Cook Islands Māori. |

---

## **Step 5: Add the project files to a GIT repository**

Before adding the project folder to the Git repository, cleanup the project folder by removing unnecessary files. Complete the following steps:
- Delete “data.js” from the project folder and remove its reference from index.html.
- Delete all flag images from the assets folder. The flag images are now taken from the links in the API response and not from the assets folder. 
- Make sure to keep “world.png” in the assets folder for the world image displayed in the web page header. 

Now, you are ready to add the project folder to your Git repository.

Here are a few tips to manage your files through Git:
- Use the “git init” command in your project folder to initialize a new Git repository and start tracking changes.
- Use the “git add” command to stage the files and folders in your project folder for the next commit. 
- To verify that the folder and its contents have been staged for the commit, you can use “git status” command.
- Commit the staged changes to your Git repository with a descriptive commit message using the “git commit” command.