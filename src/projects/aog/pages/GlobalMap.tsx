import { useState, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { AppLayout } from "../components/layout/AppLayout";
import { mockAOGRequests, type AOGRequest } from "../data/mockData";
import { airportCoordinates } from "../data/airportCoordinates";
import { MapMarker } from "../components/aog/MapMarker";
import { AOGDetailPanel } from "../components/aog/AOGDetailPanel";
import { Card, CardContent,CardHeader,CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ZoomIn, ZoomOut, RotateCcw, Globe, AlertTriangle } from "lucide-react";

// World topojson from react-simple-maps
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface AOGWithCoords extends AOGRequest {
  coords: { lat: number; lng: number };
}

export default function GlobalMap() {
  const [selectedRequest, setSelectedRequest] = useState<AOGRequest | null>(null);
  const [position, setPosition] = useState({ coordinates: [0, 20] as [number, number], zoom: 1.2 });

  // Get AOG requests with coordinates
  const aogWithCoords: AOGWithCoords[] = useMemo(() => {
    return mockAOGRequests
      .filter((req) => {
        const coords = airportCoordinates[req.location];
        return coords !== undefined;
      })
      .map((req) => ({
        ...req,
        coords: {
          lat: airportCoordinates[req.location].lat,
          lng: airportCoordinates[req.location].lng,
        },
      }));
  }, []);

  // Stats
  const criticalCount = aogWithCoords.filter((r) => r.priority === "critical").length;
  const urgentCount = aogWithCoords.filter((r) => r.priority === "urgent").length;
  const standardCount = aogWithCoords.filter((r) => r.priority === "standard").length;

  const handleZoomIn = () => {
    if (position.zoom >= 4) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom * 1.5 }));
  };

  const handleZoomOut = () => {
    if (position.zoom <= 1) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom / 1.5 }));
  };

  const handleReset = () => {
    setPosition({ coordinates: [0, 20], zoom: 1.2 });
    setSelectedRequest(null);
  };

  const handleMoveEnd = (position: { coordinates: [number, number]; zoom: number }) => {
    setPosition(position);
  };

  const handleMarkerClick = (request: AOGRequest) => {
    setSelectedRequest(request);
    // Center map on the selected location
    const coords = airportCoordinates[request.location];
    if (coords) {
      setPosition({
        coordinates: [coords.lng, coords.lat],
        zoom: Math.max(position.zoom, 2),
      });
    }
  };

  return (
    <AppLayout>
      <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden">
        {/* Map Header */}
        <div className="absolute top-4 left-4 z-10 flex gap-3">
          <Card className="bg-card/90 backdrop-blur">
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-sm flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Global AOG View
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-1">
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <div className="h-2.5 w-2.5 rounded-full bg-status-critical" />
                  <span>{criticalCount} Critical</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2.5 w-2.5 rounded-full bg-status-urgent" />
                  <span>{urgentCount} Urgent</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2.5 w-2.5 rounded-full bg-status-standard" />
                  <span>{standardCount} Standard</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <Button variant="secondary" size="icon" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="icon" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="icon" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {/* Map */}
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 150,
          }}
          className="w-full h-full bg-background"
        >
          <ZoomableGroup
            zoom={position.zoom}
            center={position.coordinates}
            onMoveEnd={handleMoveEnd}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="hsl(var(--muted))"
                    stroke="hsl(var(--border))"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "hsl(var(--muted-foreground) / 0.2)", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* AOG Markers */}
            {aogWithCoords.map((request) => (
              <Marker
                key={request.id}
                coordinates={[request.coords.lng, request.coords.lat]}
              >
                <MapMarker
                  priority={request.priority}
                  isSelected={selectedRequest?.id === request.id}
                  onClick={() => handleMarkerClick(request)}
                />
              </Marker>
            ))}
          </ZoomableGroup>
        </ComposableMap>

        {/* Selected Request Panel */}
        {selectedRequest && (
          <div className="absolute bottom-4 left-4 z-10">
            <AOGDetailPanel
              request={selectedRequest}
              onClose={() => setSelectedRequest(null)}
            />
          </div>
        )}

        {/* Quick List */}
        <div className="absolute bottom-4 right-4 z-10 max-w-xs">
          <Card className="bg-card/90 backdrop-blur">
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-status-critical" />
                Active AOG Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-1 max-h-60 overflow-y-auto">
              <div className="space-y-2">
                {aogWithCoords.slice(0, 5).map((request) => (
                  <button
                    key={request.id}
                    onClick={() => handleMarkerClick(request)}
                    className={`w-full text-left p-2 rounded-lg transition-colors ${
                      selectedRequest?.id === request.id
                        ? "bg-primary/20 border border-primary"
                        : "bg-background/50 hover:bg-background/80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">{request.location}</span>
                      <Badge
                        variant="outline"
                        className={
                          request.priority === "critical"
                            ? "border-status-critical text-status-critical"
                            : request.priority === "urgent"
                            ? "border-status-urgent text-status-urgent"
                            : "border-status-standard text-status-standard"
                        }
                      >
                        {request.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {request.tailNumber} • {request.operator}
                    </p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
