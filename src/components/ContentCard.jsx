const ContentCard = ({ title, description }) => {
  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-4">
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default ContentCard;