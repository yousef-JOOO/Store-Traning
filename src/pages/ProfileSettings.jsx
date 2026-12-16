
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  LogOut,
  Edit3,
  Save,
  X,
  LoaderCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { getme, logout } from "../api/auth.api";
import { updateUser } from "../api/users.api";
import { SetUser, SetLogout } from "../redux-toolkit/Reducers/AuthSlice";

export default function ProfileSettings() {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);

  const [user, setUser] = useState(userData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

 
  const [form, setForm] = useState({
    username: "",
    phone: "",
    avatar: "",
  });


useEffect(() => {
  let active = true;

  const loadProfile = async () => {
    // Check authentication token first
    if (!localStorage.getItem("token")) {
      dispatch(SetLogout());

      if (active) {
        setUser(null);
        setLoading(false);
      }

      return;
    }

    try {
      setLoading(true);

      const response = await getme();
      const currentUser = response.data.user;

      if (!currentUser) {
        throw new Error("User data was not returned by the server.");
      }

      if (active) {
        setUser(currentUser);
        dispatch(SetUser(currentUser));

        setForm({
          username: currentUser.username || "",
          phone: currentUser.phone || "",
          avatar: currentUser.avatar || "",
        });
      }
    } catch (err) {
      if (active) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load profile."
        );

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          dispatch(SetLogout());
          setUser(null);
        }
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  };

  loadProfile();

  return () => {
    active = false;
  };
}, [dispatch]);

  const handleEdit = () => {
    setForm({
      username: user?.username || "",
      phone: user?.phone || "",
      avatar: user?.avatar || "",
    });
    setEditing(true);
    setError("");
    setSuccess("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!user?._id) {
      setError("User ID is missing. Cannot update profile.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        username: form.username.trim(),
        phone: form.phone.trim(),
        avatar: form.avatar.trim(),
      };

      const response = await updateUser(user._id, payload);
      const updatedUser = response.data.user;

      if (!updatedUser) {
        throw new Error("The server did not return the updated user.");
      }

      setUser(updatedUser);
      dispatch(SetUser(updatedUser));
      setForm({
        username: updatedUser.username || "",
        phone: updatedUser.phone || "",
        avatar: updatedUser.avatar || "",
      });
      setEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
    } finally {
      localStorage.removeItem("token");
      dispatch(SetLogout());
      window.location.replace("/login");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-[14px] p-6 text-[#778397] dark:text-slate-400 text-center bg-[#f7f8fc] dark:bg-[#161c2c]">
        <LoaderCircle className="animate-spin" size={42} />
        <p className="m-0">Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-[14px] p-6 text-[#778397] dark:text-slate-400 text-center bg-[#f7f8fc] dark:bg-[#161c2c]">
        <AlertCircle size={38} />
        <h2 className="m-0 text-[#253044] dark:text-white">Unable to load profile</h2>
        <p className="m-0">{error || "Please log in again."}</p>
        <button
          className="mt-[10px] px-[22px] py-3 border-0 rounded-[10px] bg-[#6252d9] text-white cursor-pointer"
          onClick={() => window.location.replace("/login")}
        >
          Go to Login
        </button>
      </div>
    );
  }

  const inputClassName =
    "w-full min-h-[48px] px-[14px] border border-[#dfe3eb] dark:border-[#354158] rounded-[10px] outline-none bg-white dark:bg-[#161f30] text-[#293449] dark:text-white placeholder:text-slate-400 font-normal focus:border-[#6252d9] focus:shadow-[0_0_0_3px_rgba(98,82,217,0.1)]";

  const labelClassName =
    "flex flex-col gap-[9px] text-[#4c566a] dark:text-slate-300 text-sm font-semibold";

  return (
    <main className="min-h-screen bg-[#f7f8fc] dark:bg-[#161c2c] text-[#202b3c] dark:text-slate-200 px-4 pt-[34px] pb-[45px] min-[651px]:px-6 min-[651px]:pt-12 min-[651px]:pb-16">
      <div className="w-full max-w-[1050px] mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <span className="block mb-[9px] text-[#6252d9] dark:text-[#aaa5ff] text-xs font-extrabold tracking-[1.5px]">
              ACCOUNT SETTINGS
            </span>
            <h1 className="m-0 text-[#202b3c] dark:text-white text-[clamp(28px,4vw,38px)] font-bold">
              My Profile
            </h1>
            <p className="mt-[9px] mb-0 text-[#778397] dark:text-slate-400 text-[15px]">
              Manage your personal information and account details.
            </p>
          </div>
        </header>

        {error && (
          <div className="flex items-center gap-[10px] mb-5 px-4 py-[13px] rounded-[10px] text-sm border border-[#ffd8d8] dark:border-[#743b46] bg-[#fff3f3] dark:bg-[#38232d] text-[#c33c3c] dark:text-[#ff929c]">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-[10px] mb-5 px-4 py-[13px] rounded-[10px] text-sm border border-[#cdebd8] dark:border-[#315d48] bg-[#f0fbf4] dark:bg-[#1d382d] text-[#25824b] dark:text-[#7cdaa1]">
            <ShieldCheck size={18} />
            <span>{success}</span>
          </div>
        )}

        <section className="mb-6 bg-white dark:bg-[#202a3c] shadow-[0_3px_12px_rgba(28,39,60,0.025)] dark:shadow-none rounded-[17px] px-[18px] py-[22px] min-[651px]:rounded-[20px] min-[651px]:p-[30px]">
          <div className="flex items-center gap-[11px] min-[651px]:gap-[14px] mb-[27px]">
            <div className="grid place-items-center shrink-0 w-[41px] h-[41px] min-[651px]:w-[46px] min-[651px]:h-[46px] rounded-[13px] bg-[#f0edff] dark:bg-[#302d55] text-[#6252d9] dark:text-[#aaa5ff]">
              <User size={21} />
            </div>
            <div>
              <h2 className="m-0 text-[#253044] dark:text-white text-[17px] min-[651px]:text-[20px] font-bold">
                Personal Information
              </h2>
              <p className="mt-[5px] mb-0 text-[#8a94a5] dark:text-slate-400 text-[13px]">
                Your account details
              </p>
            </div>
            {!editing && (
              <button
                className="inline-flex items-center justify-center gap-[9px] min-h-[46px] px-5 rounded-[11px] font-semibold no-underline cursor-pointer transition-all duration-200 ease-in-out border-[1.5px] border-[#6252d9] dark:border-[#8175ed] bg-white dark:bg-[#202a3c] text-[#6252d9] dark:text-[#aaa5ff] hover:bg-[#f3f0ff] dark:hover:bg-[#302d55] ml-auto max-[650px]:min-h-[40px] max-[650px]:px-[11px] max-[650px]:text-xs max-[370px]:px-2"
                onClick={handleEdit}
              >
                <Edit3 size={17} />
                Edit Profile
              </button>
            )}
          </div>

          <div className="flex items-start min-[651px]:items-center max-[370px]:flex-col gap-4 min-[651px]:gap-[23px] pt-1 pb-[27px] border-b border-[#edf0f4] dark:border-[#2b3548]">
            <div className="grid place-items-center shrink-0 overflow-hidden w-[91px] h-[91px] min-[651px]:w-[116px] min-[651px]:h-[116px] rounded-full border-4 border-[#f0edff] dark:border-[#302d55] bg-[#f1f2f6] dark:bg-[#293448] text-[#8d91a2] dark:text-slate-400">
              {user.avatar ? (
                <img
                  className="w-full h-full object-cover"
                  src={user.avatar}
                  alt="Profile"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <User size={42} />
              )}
            </div>
            <div>
              <h3 className="mt-0 mb-[6px] text-[#202b3c] dark:text-white text-[20px] min-[651px]:text-[24px] font-bold">
                {user.username || "Admin"}
              </h3>
              <p className="mt-0 mb-[9px] text-[#778397] dark:text-slate-400 text-[13px] min-[651px]:text-[15px] max-[650px]:break-words">
                {user.email || "No email available"}
              </p>
              <span className="inline-flex px-3 py-[5px] rounded-[20px] bg-[#f0edff] dark:bg-[#302d55] text-[#6252d9] dark:text-[#aaa5ff] text-xs font-bold capitalize">
                {user.role || "Admin"}
              </span>
            </div>
          </div>

          {editing ? (
            <form
              className="grid grid-cols-1 min-[651px]:grid-cols-2 gap-[17px] min-[651px]:gap-5 pt-[25px]"
              onSubmit={handleSave}
            >
              <label className={labelClassName}>
                Username
                <input
                  className={inputClassName}
                  type="text"
                  value={form.username}
                  onChange={(event) =>
                    setForm({ ...form, username: event.target.value })
                  }
                  required
                />
              </label>

              <label className={labelClassName}>
                Phone Number
                <input
                  className={inputClassName}
                  type="tel"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                />
              </label>

              <label className={labelClassName}>
                Avatar URL
                <input
                  className={inputClassName}
                  type="url"
                  value={form.avatar}
                  onChange={(event) =>
                    setForm({ ...form, avatar: event.target.value })
                  }
                  placeholder="https://example.com/avatar.png"
                />
              </label>

              <div className="flex max-[650px]:flex-col-reverse min-[651px]:col-span-full justify-end gap-3 mt-[5px]">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-[9px] min-h-[46px] px-5 rounded-[11px] font-semibold no-underline cursor-pointer transition-all duration-200 ease-in-out border border-[#dfe3eb] dark:border-[#354158] bg-white dark:bg-[#202a3c] text-[#697487] dark:text-slate-300 hover:bg-[#f6f7fa] dark:hover:bg-[#293448] disabled:opacity-65 disabled:cursor-not-allowed max-[650px]:w-full"
                  onClick={() => setEditing(false)}
                  disabled={saving}
                >
                  <X size={17} />
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-[9px] min-h-[46px] px-5 rounded-[11px] font-semibold no-underline cursor-pointer transition-all duration-200 ease-in-out border border-[#6252d9] bg-[#6252d9] text-white hover:bg-[#5142c5] disabled:opacity-65 disabled:cursor-not-allowed max-[650px]:w-full"
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderCircle className="animate-spin" size={17} />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 min-[651px]:grid-cols-2 gap-5 min-[651px]:gap-[23px] pt-[27px]">
              <div className="flex items-center gap-[14px] text-[#9aa5b6] dark:text-slate-400">
                <Mail size={21} />
                <div className="flex flex-col min-w-0 gap-[5px]">
                  <span className="text-[#8993a3] dark:text-slate-400 text-xs">Email Address</span>
                  <strong className="break-words text-[#465267] dark:text-slate-200 text-[15px] font-semibold">
                    {user.email || "Not provided"}
                  </strong>
                </div>
              </div>
              <div className="flex items-center gap-[14px] text-[#9aa5b6] dark:text-slate-400">
                <Phone size={21} />
                <div className="flex flex-col min-w-0 gap-[5px]">
                  <span className="text-[#8993a3] dark:text-slate-400 text-xs">Phone Number</span>
                  <strong className="break-words text-[#465267] dark:text-slate-200 text-[15px] font-semibold">
                    {user.phone || "Not provided"}
                  </strong>
                </div>
              </div>
              <div className="flex items-center gap-[14px] text-[#9aa5b6] dark:text-slate-400">
                <ShieldCheck size={21} />
                <div className="flex flex-col min-w-0 gap-[5px]">
                  <span className="text-[#8993a3] dark:text-slate-400 text-xs">Account Role</span>
                  <strong className="break-words text-[#465267] dark:text-slate-200 text-[15px] font-semibold">
                    {user.role || "Admin"}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="mb-6 bg-white dark:bg-[#202a3c] shadow-[0_3px_12px_rgba(28,39,60,0.025)] dark:shadow-none rounded-[17px] px-[18px] py-[22px] min-[651px]:rounded-[20px] min-[651px]:p-[30px]">
          <div className="flex items-center gap-[11px] min-[651px]:gap-[14px] mb-[27px]">
            <div className="grid place-items-center shrink-0 w-[41px] h-[41px] min-[651px]:w-[46px] min-[651px]:h-[46px] rounded-[13px] bg-[#f0edff] dark:bg-[#302d55] text-[#6252d9] dark:text-[#aaa5ff]">
              <MapPin size={21} />
            </div>
            <div>
              <h2 className="m-0 text-[#253044] dark:text-white text-[17px] min-[651px]:text-[20px] font-bold">
                Addresses
              </h2>
              <p className="mt-[5px] mb-0 text-[#8a94a5] dark:text-slate-400 text-[13px]">
                Your saved delivery addresses
              </p>
            </div>
          </div>

          {user.addresses?.length ? (
            <div className="grid gap-[14px]">
              {user.addresses.map((address, index) => (
                <article
                  className="p-[19px] border border-[#e8eaf0] dark:border-[#2b3548] rounded-[13px] bg-[#fcfcfe] dark:bg-[#1b2537]"
                  key={index}
                >
                  <div className="flex items-center gap-[9px] text-[#6252d9] dark:text-[#aaa5ff]">
                    <MapPin size={18} />
                    <strong className="text-[#344056] dark:text-slate-200 text-[15px]">
                      Address {index + 1}
                    </strong>
                    {address.defaultAddress && (
                      <span className="ml-auto px-[10px] py-[5px] rounded-[20px] bg-[#eeeaff] dark:bg-[#302d55] text-[#6252d9] dark:text-[#aaa5ff] text-[11px] font-bold">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-3 mb-[6px] text-[#586477] dark:text-slate-300 leading-[1.7]">
                    {[address.street, address.building, address.city, address.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  {address.postalCode && (
                    <small className="text-[#8b95a5] dark:text-slate-400">
                      Postal Code: {address.postalCode}
                    </small>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 py-[18px] text-[#8d97a7] dark:text-slate-400">
              <MapPin size={25} />
              <p className="m-0 text-[15px]">No addresses saved yet.</p>
            </div>
          )}
          <p className="mt-4 mb-0 text-[#929bad] dark:text-slate-500 text-xs leading-[1.6]">
            Address editing is not available through the currently documented API.
          </p>
        </section>

        <section className="mb-6 bg-white dark:bg-[#202a3c] shadow-[0_3px_12px_rgba(28,39,60,0.025)] dark:shadow-none rounded-[17px] px-[18px] py-[22px] min-[651px]:rounded-[20px] min-[651px]:p-[30px]">
          <div className="flex items-center gap-[11px] min-[651px]:gap-[14px] mb-[27px]">
            <div className="grid place-items-center shrink-0 w-[41px] h-[41px] min-[651px]:w-[46px] min-[651px]:h-[46px] rounded-[13px] bg-[#f0edff] dark:bg-[#302d55] text-[#6252d9] dark:text-[#aaa5ff]">
              <Lock size={21} />
            </div>
            <div>
              <h2 className="m-0 text-[#253044] dark:text-white text-[17px] min-[651px]:text-[20px] font-bold">
                Security
              </h2>
              <p className="mt-[5px] mb-0 text-[#8a94a5] dark:text-slate-400 text-[13px]">
                Keep your account secure
              </p>
            </div>
          </div>
          <div className="flex max-[650px]:flex-col items-start min-[651px]:items-center justify-between gap-5">
            <div>
              <strong className="text-[#344056] dark:text-slate-200 text-[15px]">Password</strong>
              <p className="mt-[7px] mb-0 text-[#8993a3] dark:text-slate-400 text-[13px] leading-[1.5]">
                Password reset is available through email verification.
              </p>
            </div>
            <a
              href="/forgot-password"
              className="inline-flex items-center justify-center gap-[9px] min-h-[46px] px-5 rounded-[11px] font-semibold no-underline cursor-pointer transition-all duration-200 ease-in-out border-[1.5px] border-[#6252d9] dark:border-[#8175ed] bg-white dark:bg-[#202a3c] text-[#6252d9] dark:text-[#aaa5ff] hover:bg-[#f3f0ff] dark:hover:bg-[#302d55] max-[650px]:w-full"
            >
              Reset Password
            </a>
          </div>
          <p className="mt-4 mb-0 text-[#929bad] dark:text-slate-500 text-xs leading-[1.6]">
            Password reset requires an OTP sent to your registered email.
          </p>
        </section>

        <button
          className="flex w-full min-h-[58px] items-center justify-center gap-3 border-0 rounded-[13px] bg-[#e50920] hover:bg-[#c90018] text-white text-base font-bold cursor-pointer transition-colors duration-200 ease-in-out"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </main>
  );
}
