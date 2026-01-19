"use client";

import { useUser } from "@/context/UserContext";
import { Lock, LogOut, Mail, Phone, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

const Settings = () => {
  const { user, logout } = useUser();
  const router = useRouter();


  const handleResetPassword = async () => {
    router.push("/forgot-password")
  };

  const handleLogout = () => {
    logout();
    router.push("/signin");
  };

  const handleKYCVerification = () => {
    router.push("/kyc");
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#0A0A0A]">
      <div className="flex-1 w-full max-w-[1440px] mx-auto md:px-6 pb-8 pt-4">
        <div className="grid grid-cols-1 gap-6">
          {/* Profile Section */}
          <div className="bg-[#181818] rounded-2xl p-6">
            <h2 className="text-xl font-medium mb-6">Profile Settings</h2>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-4 p-4 bg-[#202020] rounded-xl">
                <div className="h-10 w-10 flex items-center justify-center bg-[#282828] rounded-xl">
                  <Mail className="h-5 w-5 text-[#3AEBA5]" />
                </div>
                <div>
                  <p className="text-sm text-[#717171]">Email</p>
                  <p className="font-medium">{user?.email || "Not set"}</p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex items-center gap-4 p-4 bg-[#202020] rounded-xl">
                <div className="h-10 w-10 flex items-center justify-center bg-[#282828] rounded-xl">
                  <Phone className="h-5 w-5 text-[#3AEBA5]" />
                </div>
                <div>
                  <p className="text-sm text-[#717171]">Phone Number</p>
                  <p className="font-medium">
                    {user?.phonenumber || "Not set"}
                  </p>
                </div>
              </div>

              {/* KYC Verification */}
              <button
                onClick={handleKYCVerification}
                className="flex items-center gap-4 p-4 bg-[#202020] rounded-xl w-full hover:bg-[#282828] transition-colors group"
              >
                <div className="h-10 w-10 flex items-center justify-center bg-[#282828] group-hover:bg-[#323232] rounded-xl transition-colors">
                  <ShieldCheck className="h-5 w-5 text-[#3AEBA5]" />
                </div>
                <div className="text-left">
                  <p className="font-medium">KYC Verification</p>
                  <p className="text-sm text-[#717171]">
                    Complete your identity verification
                  </p>
                </div>
                {user?.kycVerification ? (
                  <span className="ml-auto text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">
                    Verified
                  </span>
                ) : (
                  <span className="ml-auto text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full">
                    Pending
                  </span>
                )}
              </button>

              {/* Reset Password */}
              <button
                onClick={handleResetPassword}
                className="flex items-center gap-4 p-4 bg-[#202020] rounded-xl w-full hover:bg-[#282828] transition-colors group"
              >
                <div className="h-10 w-10 flex items-center justify-center bg-[#282828] group-hover:bg-[#323232] rounded-xl transition-colors">
                  <Lock className="h-5 w-5 text-[#3AEBA5]" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Reset Password</p>
                  <p className="text-sm text-[#717171]">
                    Change your account password
                  </p>
                </div>
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-4 p-4 bg-[#202020] rounded-xl w-full hover:bg-[#282828] transition-colors group"
              >
                <div className="h-10 w-10 flex items-center justify-center bg-[#282828] group-hover:bg-[#323232] rounded-xl transition-colors">
                  <LogOut className="h-5 w-5 text-red-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-red-500">Logout</p>
                  <p className="text-sm text-[#717171]">
                    Sign out of your account
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
