# CV Application

This is a ReactJS project that allows users to create and manage a CV
(Curriculum Vitae) by entering and editing details in different
sections.

## Features

-   **Three Sections:**

    1.  Personal Details\
    2.  Educational Details\
    3.  Practical Experience

-   **Editable Fields:** Each section contains fields that the user can
    input.

-   **Submit & Edit Buttons:**

    -   **Submit:** Locks the section to prevent further editing.\
    -   **Edit:** Unlocks the section to allow editing.

-   **State Management:** Implemented using React's `useState` hook to
    manage edit/submit state dynamically for each section.

## How It Works

1.  Each section maintains its own edit state (`isEditable`).\
2.  When the user clicks **Edit**, the section becomes editable.\
3.  When the user clicks **Submit**, the fields become read-only to
    prevent changes.

## Installation and Setup

1.  Clone the repository:

    ``` bash
    git clone <repository-url>
    ```

2.  Navigate to the project directory:

    ``` bash
    cd cv-application
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm start
    ```

The application will run on `http://localhost:3000` by default.

## Tech Stack

-   **ReactJS** (Frontend)\
-   **CSS** (Styling)\
-   **JavaScript (ES6+)**

## Usage

-   Fill in your personal, educational, and practical experience
    details.\
-   Use **Edit** to make changes, then **Submit** to lock them.\
-   Ideal for creating a professional CV layout dynamically.

## License

This project is for educational purposes.
