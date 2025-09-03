const UserProfileFormSkeleton = () => {
  return (
    <div className="w-full max-w-md space-y-6 animate-pulse">
      <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md w-3/5"></div>

      <div className="space-y-2">
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md w-1/4"></div>
        <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md"></div>
      </div>

      <div className="space-y-2">
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md w/14"></div>
        <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md"></div>
      </div>

      <div className="h-12 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-md w-2/5 mt-4"></div>
    </div>
  );
};

export default UserProfileFormSkeleton;
