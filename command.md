# Command Reference

This file contains the basic setup and run commands for the `server`, `interfaceNew`, `test`, and `fault_detection_model` projects.

## Initial Setup

### Server

```powershell
cd server
bun install
Copy-Item .env.example .env
```

### Main mobile app

```powershell
cd interfaceNew
npm install
```

### Main mobile app iOS run (macOS only)

```bash
cd interfaceNew
npm run ios
```

## Run The Server

### Development Mode With Bun Watch

```powershell
cd server
bun run dev
```

### Run Server With Bun

```powershell
cd server
bun run start:bun
```

### Run Server With Node

```powershell
cd server
bun run start
```

### Check Server Health

```powershell
curl.exe -s http://localhost:4000/api/health
```

## Run The Main Mobile App

### Start Metro Bundler

```powershell
cd interfaceNew
npm start
```

### Run Android App

```powershell
cd interfaceNew
npm run android
```

### Run iOS App

```bash
cd interfaceNew
npm run ios
```

## Recommended Local Workflow

Open separate terminals:

### Terminal 1

```powershell
cd server
bun run dev
```

### Terminal 2

```powershell
cd interfaceNew
npm start
```

### Terminal 3

```powershell
cd interfaceNew
npm run android
```

## Useful Main Mobile App Command

```powershell
cd interfaceNew
npm run lint
```

## Sensor Recorder

```powershell
cd test
npm install
npm start
```

Use `npm run android`, `npm run ios`, or `npm run web` from `test` to launch a platform target.

## Optional Model Environment

```powershell
cd fault_detection_model
python -m venv .venv
pip install torch torchvision
pip install -r requirements-gpu.txt
python verify_gpu.py
```

## Optional Mobile Reset

`npm run reset-project` is available from `interfaceNew`; it resets starter project files and should only be used intentionally.
