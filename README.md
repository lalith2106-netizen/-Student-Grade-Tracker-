# Student Grade Tracker - Full Stack Application

A comprehensive, state-of-the-art Student Grade Tracker web application featuring a Java Spring Boot REST backend and a Vite-React frontend styled with a modern dark-themed glassmorphism interface.

---

## Project Folder Structure

```
task 1/
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/
│           │       └── gradetracker/
│           │           ├── GradeTrackerApplication.java
│           │           ├── controller/
│           │           │   └── StudentController.java
│           │           ├── exception/
│           │           │   ├── GlobalExceptionHandler.java
│           │           │   └── ResourceNotFoundException.java
│           │           ├── model/
│           │           │   ├── Student.java
│           │           │   └── StudentStatistics.java
│           │           ├── repository/
│           │           │   └── StudentRepository.java
│           │           └── service/
│           │               └── StudentService.java
│           └── resources/
│               └── application.properties
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── components/
│       │   ├── Dashboard.jsx
│       │   ├── Navigation.jsx
│       │   ├── StudentForm.jsx
│       │   ├── StudentList.jsx
│       │   └── StatisticsView.jsx
│       └── utils/
│           └── api.js
└── README.md
```

---

## API Documentation

The Spring Boot backend exposes a JSON REST API under `/api/students`. All request and response bodies use JSON format.

### 1. Retrieve All Students
* **Endpoint**: `GET /api/students`
* **Query Parameters** (Optional):
  * `search` (String): Filter students by Name or ID (case-insensitive substring match).
  * `sortBy` (String): Field to sort by. Options: `id`, `name`, `score` (Default: `id`).
  * `direction` (String): Sort direction. Options: `asc`, `desc` (Default: `asc`).
* **Response**: `200 OK`
* **Sample Output**:
  ```json
  [
    { "id": "ST1001", "name": "Liam Neeson", "score": 92.5 },
    { "id": "ST1002", "name": "Jane Watson", "score": 85.0 }
  ]
  ```

### 2. Retrieve Student by ID
* **Endpoint**: `GET /api/students/{id}`
* **Response**: `200 OK` or `404 Not Found`
* **Sample Output**:
  ```json
  { "id": "ST1001", "name": "Liam Neeson", "score": 92.5 }
  ```

### 3. Register New Student
* **Endpoint**: `POST /api/students`
* **Request Body** (JSON):
  ```json
  {
    "id": "ST1009",
    "name": "Harry Potter",
    "score": 88.5
  }
  ```
* **Validation Rules**:
  * `id`: Must not be blank, can only contain letters, numbers, dashes, and underscores.
  * `name`: Must not be blank, length between 2 and 50 characters.
  * `score`: Must not be null, numeric value between 0.0 and 100.0.
* **Response**: `201 Created` on success, or `400 Bad Request` if validations fail.

### 4. Update Student Details
* **Endpoint**: `PUT /api/students/{id}`
* **Request Body**: (Identical format to POST, but ID is locked and read-only)
* **Response**: `200 OK` on success, or `400 Bad Request` on validation failure, or `404 Not Found`.

### 5. Delete Student Record
* **Endpoint**: `DELETE /api/students/{id}`
* **Response**: `244 No Content` / `204 No Content` on success, or `404 Not Found`.

### 6. Retrieve Grade Statistics
* **Endpoint**: `GET /api/students/statistics`
* **Response**: `200 OK`
* **Sample Output**:
  ```json
  {
    "averageScore": 82.31,
    "highestScore": 99.5,
    "lowestScore": 48.0,
    "totalStudents": 8,
    "gradeDistribution": {
      "A": 3,
      "B": 1,
      "C": 2,
      "D": 1,
      "F": 1
    }
  }
  ```

### 7. Export Report as CSV
* **Endpoint**: `GET /api/students/export/csv`
* **Response**: `200 OK` with header `Content-Disposition: attachment; filename="student_grade_report.csv"`.
* **Output Format**: CSV download file listing: Student ID, Student Name, Grade/Score, and Letter Grade.

---

## Instructions to Run Locally

### Prerequisites
Make sure you have the following installed:
1. **Java JDK 17** (or above)
2. **Node.js** (v18 or above) & **npm**

---

### Step 1: Running the Backend

#### Option A: Running from IntelliJ IDEA (Recommended)
1. Open **IntelliJ IDEA**.
2. Select **Open** and choose the `backend/` folder.
3. Allow IntelliJ to import the Maven dependencies (it will automatically download them).
4. Run the project by clicking the green **Run** button next to `GradeTrackerApplication.java`.
5. The backend will start on port `8080`.

#### Option B: Running from Command Line (Maven)
If Maven is installed globally, navigate to the `backend/` directory and run:
```bash
mvn spring-boot:run
```
Alternatively, since IntelliJ embeds Maven, you can run:
```powershell
# Windows PowerShell
$env:JAVA_HOME = "C:\Users\lalit\.jdks\ms-17.0.19" # Replace with your JDK path if needed
& "C:\Program Files\JetBrains\IntelliJ IDEA 2026.1.3\plugins\maven\lib\maven3\bin\mvn.cmd" spring-boot:run
```

---

### Step 2: Running the Frontend

1. Open your terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.
5. The Vite server is configured to proxy all `/api` calls directly to the Spring Boot server running on port `8080`.

---

## Design and Features

1. **KPI Statistics Cards**: Dashboard metrics update instantly on add/edit/delete, displaying Average, Min, Max, and Pass/Fail rates with glowing borders.
2. **Interactive SVG Charts**: Custom React SVG charts dynamically render grade bar ranges and student performance area curves. Points are hoverable to view tooltips, preventing heavy bundle loads.
3. **Advanced Filter & Sort**: Fast client-side search by name/ID, sorting by score/alphabet, and filtering by letter grade band.
4. **Toast Notifications**: Built-in micro-animation system displaying green success toasts and red error toasts (featuring full backend validation error strings).
5. **Print Stylesheets**: Supports standard browsers' PDF printing (`Ctrl+P` or via the UI button), styling the list into a clean, borderless formal grade sheet report card.
