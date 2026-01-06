import ApperIcon from "@/components/ApperIcon";

const Empty = ({ 
  title = "No Content Yet", 
  description = "Check back later for new updates",
  icon = "Inbox",
  action
}) => {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-8">
      <div className="text-center space-y-6 max-w-md">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl"></div>
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-full w-full h-full flex items-center justify-center border border-primary/30">
            <ApperIcon name={icon} size={48} className="text-primary" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-display font-bold text-white">{title}</h3>
          <p className="text-gray-400 font-body">{description}</p>
        </div>

        {action && (
          <button
            onClick={action.onClick}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-display font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
          >
            <span>{action.label}</span>
            <ApperIcon name="ArrowRight" size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Empty;