import ApperIcon from "@/components/ApperIcon";

const ErrorView = ({ message = "Something went wrong", onRetry }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-purple-950/20 to-background p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-error/20 to-error/5 rounded-full blur-xl"></div>
          <div className="relative bg-gradient-to-br from-error/20 to-error/10 rounded-full w-full h-full flex items-center justify-center border border-error/30">
            <ApperIcon name="AlertCircle" size={48} className="text-error" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-white">Oops!</h2>
          <p className="text-gray-400 font-body">{message}</p>
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-display font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
          >
            <ApperIcon name="RotateCw" size={20} />
            <span>Try Again</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorView;