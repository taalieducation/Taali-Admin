import React, { useEffect, useState } from "react";
import {
  Save,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { SiTiktok } from "react-icons/si"; // For TikTok
import { FaLinkedin, FaXTwitter } from "react-icons/fa6"; // For Twitter's X logo
import { GetData, PostData } from "../utils/Fetch";

const Settings = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    contact: {
      email: "",
      phone: ["", ""],
      location: "",
    },
    social: {
      facebook: "",
      instagram: "",
      tiktok: "",
      youtube: "",
      twitter: "",
      linkedin:""
    },
    gMap: "",
  });

  useEffect(() => {
    const get = async () => {
      try {
        const res = await GetData(`/api/v1/client/setting`);
        if (res.error) {
          throw new Error(res.error);
        }
        
        // Transform the server data structure to match component expectations
        const transformedSettings = {
          contact: {
            email: res?.data?.contact?.mail || "",
            phone: res?.data?.contact?.phone || ["", ""],
            location: res?.data?.contact?.location || "",
          },
          social: {
            facebook: res?.data?.social?.facebook || "",
            instagram: res?.data?.social?.instagram || "",
            tiktok: res?.data?.social?.tiktok || "",
            youtube: res?.data?.social?.youtube || "",
            twitter: res?.data?.social?.twitter || "",
            linkedin:res?.data?.social?.linkedin || ""
          },
          gMap: res?.data?.gMap|| "",
        };
        
        setSettings(transformedSettings);
      } catch (error) {
        alert(error?.message);
      }
    };

    get();
  }, []);
const handleSave = async () => {
  setLoading(true);
  try {
    // Directly match server schema (no nested "data")
    const serverData = {
      contact: {
        mail: settings.contact.email,
        phone: settings.contact.phone,
        location: settings.contact.location,
      },
      social: {
        facebook: settings.social.facebook,
        instagram: settings.social.instagram,
        tiktok: settings.social.tiktok,
        youtube: settings.social.youtube,
        twitter: settings.social.twitter,
        linkedin:settings.social.linkedin,
      },
      gMap: settings.gMap,
    };

    const res = await PostData(
      `/api/v1/admin/setting`,
      JSON.stringify(serverData),
      {
        "Content-Type": "application/json",
      }
    );

    if (res.error) {
      throw new Error(res.error);
    }

    setLoading(false);
    alert("Settings saved successfully!");
  } catch (error) {
    setLoading(false);
    alert(error?.message || "Error saving settings. Please try again.");
  }
};

  const handleContactChange = (field, value, index = null) => {
    setSettings((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]:
          index !== null
            ? prev.contact[field].map((p, i) => (i === index ? value : p))
            : value,
      },
    }));
  };

  const handleSocialChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      social: { ...prev.social, [field]: value },
    }));
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? (
            "Saving..."
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save
            </>
          )}
        </button>
      </div>

      {/* Contact Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Mail className="h-5 w-5 mr-2 text-gray-500" /> Contact Info
        </h2>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={settings.contact.email}
            onChange={(e) => handleContactChange("email", e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
          {settings.contact.phone.map((phone, index) => (
            <input
              key={index}
              type="tel"
              placeholder={`Phone ${index + 1}`}
              value={phone}
              onChange={(e) =>
                handleContactChange("phone", e.target.value, index)
              }
              className="w-full px-3 py-2 border rounded-md"
            />
          ))}
          <input
            type="text"
            placeholder="Location"
            value={settings.contact.location}
            onChange={(e) => handleContactChange("location", e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
      </div>

      {/* Social Media Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold mb-4">Social Media</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center">
            <Facebook className="h-5 w-5 mr-2 text-blue-600" />
            <input
              type="text"
              placeholder="Facebook URL"
              value={settings.social.facebook}
              onChange={(e) => handleSocialChange("facebook", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex items-center">
            <Instagram className="h-5 w-5 mr-2 text-pink-500" />
            <input
              type="text"
              placeholder="Instagram URL"
              value={settings.social.instagram}
              onChange={(e) => handleSocialChange("instagram", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex items-center">
            <SiTiktok className="h-5 w-5 mr-2 text-black" />
            <input
              type="text"
              placeholder="TikTok URL"
              value={settings.social.tiktok}
              onChange={(e) => handleSocialChange("tiktok", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex items-center">
            <Youtube className="h-5 w-5 mr-2 text-red-600" />
            <input
              type="text"
              placeholder="YouTube URL"
              value={settings.social.youtube}
              onChange={(e) => handleSocialChange("youtube", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex items-center">
            <FaXTwitter className="h-5 w-5 mr-2 text-black" />
            <input
              type="text"
              placeholder="Twitter/X URL"
              value={settings.social.twitter}
              onChange={(e) => handleSocialChange("twitter", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div> <div className="flex items-center">
            <FaLinkedin className="h-5 w-5 mr-2 text-black" />
            <input
              type="text"
              placeholder="Linkedin URL"
              value={settings.social.linkedin}
              onChange={(e) => handleSocialChange("linkedin", e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div> 
        </div>
      </div>

      {/* Google Map Section */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <MapPin className="h-5 w-5 mr-2 text-red-500" /> Google Map Embed
        </h2>
        <textarea
          placeholder="Paste Google Map iframe code here"
          value={settings.gMap}
          onChange={(e) =>
            setSettings((prev) => ({ ...prev, gMap: e.target.value }))
          }
          className="w-full px-3 py-2 border rounded-md h-32"
        ></textarea>
        {settings.gMap && (
          <div className="mt-4 aspect-video w-full">
            <div dangerouslySetInnerHTML={{ __html: settings.gMap }} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;