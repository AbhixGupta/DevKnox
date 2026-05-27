#!/bin/bash

# Devknox Website - Podman Deployment Script
# This script builds and runs the Devknox website using Podman

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Configuration
IMAGE_NAME="devknox-website"
CONTAINER_NAME="devknox-web"
PORT=3000

echo -e "${CYAN}================================================${NC}"
echo -e "${CYAN}   Devknox Website - Podman Deployment${NC}"
echo -e "${CYAN}================================================${NC}"
echo ""

# Check if Podman is installed
if ! command -v podman &> /dev/null; then
    echo -e "${RED}❌ Podman is not installed!${NC}"
    echo -e "${YELLOW}Installing Podman...${NC}"
    brew install podman
    echo -e "${GREEN}✅ Podman installed successfully${NC}"
fi

# Check Podman version
echo -e "${CYAN}🔍 Checking Podman version...${NC}"
podman --version

# Initialize Podman machine if needed (macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    if ! podman machine list | grep -q "Currently running"; then
        echo -e "${YELLOW}⚙️  Initializing Podman machine...${NC}"
        podman machine init 2>/dev/null || echo -e "${YELLOW}Machine already initialized${NC}"
        echo -e "${YELLOW}▶️  Starting Podman machine...${NC}"
        podman machine start
        sleep 5
    else
        echo -e "${GREEN}✅ Podman machine is already running${NC}"
    fi
fi

# Stop and remove existing container if running
if podman ps -a | grep -q "$CONTAINER_NAME"; then
    echo -e "${YELLOW}🛑 Stopping existing container...${NC}"
    podman stop "$CONTAINER_NAME" 2>/dev/null || true
    echo -e "${YELLOW}🗑️  Removing existing container...${NC}"
    podman rm "$CONTAINER_NAME" 2>/dev/null || true
fi

# Build the image
echo -e "${CYAN}🔨 Building Docker image...${NC}"
podman build -t "$IMAGE_NAME:latest" .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Image built successfully!${NC}"
else
    echo -e "${RED}❌ Failed to build image${NC}"
    exit 1
fi

# Run the container
echo -e "${CYAN}🚀 Starting container...${NC}"
podman run -d \
    --name "$CONTAINER_NAME" \
    -p "$PORT:80" \
    --restart unless-stopped \
    "$IMAGE_NAME:latest"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Container started successfully!${NC}"
else
    echo -e "${RED}❌ Failed to start container${NC}"
    exit 1
fi

# Wait for container to be healthy
echo -e "${CYAN}⏳ Waiting for application to be ready...${NC}"
sleep 3

# Check if container is running
if podman ps | grep -q "$CONTAINER_NAME"; then
    echo -e "${GREEN}✅ Container is running!${NC}"
    echo ""
    echo -e "${CYAN}================================================${NC}"
    echo -e "${GREEN}🎉 Deployment Successful!${NC}"
    echo -e "${CYAN}================================================${NC}"
    echo ""
    echo -e "${CYAN}🌐 Access your website at:${NC} ${GREEN}http://localhost:$PORT${NC}"
    echo ""
    echo -e "${CYAN}📊 Useful Commands:${NC}"
    echo -e "  View logs:        ${YELLOW}podman logs -f $CONTAINER_NAME${NC}"
    echo -e "  Stop container:   ${YELLOW}podman stop $CONTAINER_NAME${NC}"
    echo -e "  Start container:  ${YELLOW}podman start $CONTAINER_NAME${NC}"
    echo -e "  Restart:          ${YELLOW}podman restart $CONTAINER_NAME${NC}"
    echo -e "  Remove:           ${YELLOW}podman rm -f $CONTAINER_NAME${NC}"
    echo -e "  Shell access:     ${YELLOW}podman exec -it $CONTAINER_NAME sh${NC}"
    echo ""
else
    echo -e "${RED}❌ Container failed to start${NC}"
    echo -e "${YELLOW}Checking logs...${NC}"
    podman logs "$CONTAINER_NAME"
    exit 1
fi
