const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-purple-950/20 to-background">
      <div className="text-center space-y-6">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 rounded-full border-4 border-primary/30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-accent animate-spin" style={{ animationDuration: "1.5s" }}></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 w-48 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full mx-auto animate-pulse"></div>
          <div className="h-3 w-32 bg-gradient-to-r from-secondary/20 via-secondary/40 to-secondary/20 rounded-full mx-auto animate-pulse" style={{ animationDelay: "0.2s" }}></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;