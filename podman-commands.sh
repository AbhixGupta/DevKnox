#!/bin/bash

# Quick Podman Commands for Devknox Website

CONTAINER_NAME="devknox-web"
IMAGE_NAME="devknox-website"
PORT=3000

case "$1" in
    start)
        echo "🚀 Starting Devknox container..."
        podman start $CONTAINER_NAME
        echo "✅ Container started! Visit: http://localhost:$PORT"
        ;;

    stop)
        echo "🛑 Stopping Devknox container..."
        podman stop $CONTAINER_NAME
        echo "✅ Container stopped"
        ;;

    restart)
        echo "🔄 Restarting Devknox container..."
        podman restart $CONTAINER_NAME
        echo "✅ Container restarted! Visit: http://localhost:$PORT"
        ;;

    logs)
        echo "📋 Showing logs (Ctrl+C to exit)..."
        podman logs -f $CONTAINER_NAME
        ;;

    shell)
        echo "🐚 Opening shell in container..."
        podman exec -it $CONTAINER_NAME sh
        ;;

    status)
        echo "📊 Container status:"
        podman ps -a | grep $CONTAINER_NAME || echo "Container not found"
        ;;

    remove)
        echo "🗑️  Removing container and image..."
        podman rm -f $CONTAINER_NAME 2>/dev/null || true
        podman rmi -f $IMAGE_NAME 2>/dev/null || true
        echo "✅ Cleaned up"
        ;;

    rebuild)
        echo "🔨 Rebuilding and restarting..."
        podman stop $CONTAINER_NAME 2>/dev/null || true
        podman rm $CONTAINER_NAME 2>/dev/null || true
        podman build -t $IMAGE_NAME:latest .
        podman run -d --name $CONTAINER_NAME -p $PORT:80 --restart unless-stopped $IMAGE_NAME:latest
        echo "✅ Rebuild complete! Visit: http://localhost:$PORT"
        ;;

    *)
        echo "Devknox Podman Management"
        echo ""
        echo "Usage: $0 {start|stop|restart|logs|shell|status|remove|rebuild}"
        echo ""
        echo "Commands:"
        echo "  start    - Start the container"
        echo "  stop     - Stop the container"
        echo "  restart  - Restart the container"
        echo "  logs     - View container logs"
        echo "  shell    - Open shell in container"
        echo "  status   - Check container status"
        echo "  remove   - Remove container and image"
        echo "  rebuild  - Rebuild image and restart container"
        exit 1
        ;;
esac
