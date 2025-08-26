#!/bin/bash

echo "Starting frontend server"
echo "Installing dependencies..."
pnpm install

# Run the development server
echo "Starting development server..."
pnpm run dev