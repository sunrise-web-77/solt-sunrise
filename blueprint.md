# Project Blueprint

## Overview

This project is a web application for generating random numbers. It provides a simple and visually appealing interface for users to get a random number within a specified range.

## Implemented Features

*   **Initial Setup:** Basic HTML, CSS, and JS files.
*   **Core Functionality:**
    *   A display area to show the generated number.
    *   A "Generate Number" button.
    *   JavaScript logic to generate a random number between 1 and 100.

## Current Task: Add Min/Max Range Inputs

*   **Goal:** Allow users to specify the minimum and maximum values for the random number generation.
*   **Plan:**
    1.  **Update HTML (`index.html`):**
        *   Add two input fields, one for the minimum value and one for the maximum value.
        *   Add labels for the new input fields.
    2.  **Update CSS (`style.css`):**
        *   Style the input fields and their container to match the overall design aesthetic.
    3.  **Update JavaScript (`main.js`):**
        *   Read the values from the min and max input fields when the "Generate" button is clicked.
        *   Add input validation to ensure that min is less than or equal to max and that both are valid numbers.
        *   Use the provided range to generate the random number.
        *   Display an error message if the inputs are invalid.
