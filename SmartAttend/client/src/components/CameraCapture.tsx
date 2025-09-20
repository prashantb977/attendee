import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, Zap, CheckCircle, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface DetectedFace {
  id: string;
  name: string;
  confidence: number;
  status: "recognized" | "unknown";
}

export default function CameraCapture() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [detectedFaces, setDetectedFaces] = useState<DetectedFace[]>([]);
  const [hasImage, setHasImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock face detection process
  const processImage = async () => {
    setIsProcessing(true);
    setProgress(0);
    setDetectedFaces([]);

    // Simulate processing steps
    const steps = [
      { progress: 25, delay: 800 },
      { progress: 50, delay: 1000 },
      { progress: 75, delay: 600 },
      { progress: 100, delay: 400 }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, step.delay));
      setProgress(step.progress);
    }

    // Mock detected faces
    const mockFaces: DetectedFace[] = [
      { id: "1", name: "Alice Johnson", confidence: 95, status: "recognized" },
      { id: "2", name: "Bob Smith", confidence: 88, status: "recognized" },
      { id: "3", name: "Unknown Student", confidence: 72, status: "unknown" }
    ];

    setDetectedFaces(mockFaces);
    setIsProcessing(false);
    console.log("Face detection completed", mockFaces);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setHasImage(true);
      console.log("Image uploaded:", file.name);
    }
  };

  return (
    <Card className="hover-elevate">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Attendance Capture
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Area */}
        <div 
          className="border-2 border-dashed border-muted rounded-lg p-8 text-center hover-elevate cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
          data-testid="area-upload"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            data-testid="input-file"
          />
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
              <Upload className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">
                {hasImage ? "Image Ready for Processing" : "Upload Classroom Photo"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Drag and drop or click to select image
              </p>
            </div>
          </div>
        </div>

        {/* Processing Controls */}
        <div className="flex gap-4">
          <Button 
            onClick={processImage}
            disabled={!hasImage || isProcessing}
            className="flex-1 hover-elevate"
            data-testid="button-process"
          >
            <Zap className="w-4 h-4 mr-2" />
            {isProcessing ? "Processing..." : "Start AI Recognition"}
          </Button>
        </div>

        {/* Progress */}
        {isProcessing && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing Image</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {/* Results */}
        {detectedFaces.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-medium text-sm">Detected Students ({detectedFaces.length})</h4>
            <div className="space-y-2">
              {detectedFaces.map((face) => (
                <div 
                  key={face.id} 
                  className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                  data-testid={`result-face-${face.id}`}
                >
                  <div className="flex items-center gap-3">
                    {face.status === "recognized" ? (
                      <CheckCircle className="w-5 h-5 text-attendance-present" />
                    ) : (
                      <XCircle className="w-5 h-5 text-attendance-absent" />
                    )}
                    <div>
                      <p className="text-sm font-medium">{face.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Confidence: {face.confidence}%
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={face.status === "recognized" ? "secondary" : "destructive"}
                    className={face.status === "recognized" 
                      ? "bg-attendance-present/10 text-attendance-present" 
                      : "bg-attendance-absent/10 text-attendance-absent"
                    }
                  >
                    {face.status === "recognized" ? "Present" : "Unknown"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}