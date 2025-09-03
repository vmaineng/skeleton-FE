import { useState, useEffect } from "react";
import UserProfileFormSkeleton from "./UserProfileFormSkeleton";
import UserForm from "./UserForm";
import { User } from "../types";

function UserProfileForm() {
  const [userData, setUserData] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const mockUserData = {
          name: "Jane Doe",
          email: "jane.doe@example.com",
        };
        setUserData(mockUserData);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
          console.error("Non-error object thrown:", err);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (isLoading) {
    return <UserProfileFormSkeleton />;
  }

  if (error) {
    return <div className="text-red-50 font-medium">Error: {error}</div>;
  }

  if (!userData) {
    return null;
  }
  return <UserForm userData={userData} />;
}

export default UserProfileForm;
