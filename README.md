# Deployment Assistant

A React-based deployment assistant application that provides a ChatGPT-like interface for deploying GitHub repositories.

## Features

- 🤖 ChatGPT-style chat interface
- 🚀 Support for GitHub repository URL input
- ⏳ Real-time deployment status display
- 📊 Complete deployment result presentation
- 📱 Responsive design, mobile-friendly

## Quick Start

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

The application will start at http://localhost:3000

### Build for Production

```bash
npm run build
```

## Usage

1. Enter a GitHub repository URL in the input box
2. Click the "Send" button to start deployment
3. Wait for deployment to complete (usually takes a few minutes)
4. View the deployment results

## API Interface

The application sends POST requests to `http://localhost:8080/deploy` with the following format:

```json
{
  "input": "https://github.com/username/repository"
}
```

Response format:

```json
{
  "deployment_result": {
    "deployment_url": null,
    "has_result": false,
    "intent": {},
    "repo_url": "unknown",
    "status": "success",
    "total_duration_seconds": 291.10837626457214
  },
  "deployment_url": null,
  "session_id": "20250906_131703",
  "success": true,
  "terraform_outputs": null
}
```

## Tech Stack

- React 18
- CSS3 (Flexbox, Grid)
- Fetch API
- Responsive Design

## Project Structure

```
src/
├── App.js          # Main application component
├── App.css         # Application styles
├── index.js        # Application entry point
└── index.css       # Global styles
```

## Example Usage

Try deploying this repository: [https://github.com/bochaoli95/COEN6761](https://github.com/bochaoli95/COEN6761)

The application is designed to deploy applications on Azure and other cloud platforms.
