// src/components/PageLayout.jsx
const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {children}
    </div>
  );
};

export default PageLayout;
