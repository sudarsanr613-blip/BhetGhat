#!/bin/bash
cd "$(dirname "$0")"

echo "========================================"
echo "   Starting BhetGhat Social Network"
echo "========================================"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: Node.js is not found."
    echo "Please download and install it from: https://nodejs.org/"
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

echo "🚀 Starting development server..."
echo "Once ready, open your browser to: http://localhost:3000"
echo "To stop the server, press Ctrl + C"
echo ""

npm run dev
