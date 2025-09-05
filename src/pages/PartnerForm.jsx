import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { savePartner } from "../features/partners/partnersSlice";
import LoadingSpinner from "../components/LoadingSpinner";
import { GetData } from "../utils/Fetch";

const PartnerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.partners);

  const isEdit = id !== "new";

  const [formData, setFormData] = useState({
    name: "",
    icon: null, // always keep null for file, original image is in originalPreview
  });

  const [preview, setPreview] = useState("");
  const [originalPreview, setOriginalPreview] = useState(""); // server image
  useEffect(() => {
    const get = async () => {
      const partner = (await GetData(`/api/v1/client/get-partner/${id}`))?.data;
      const serverImage = partner?.icon
        ? partner.icon?.includes(import.meta.env.VITE_SERVER)
          ? partner?.icon
          : `${import.meta.env.VITE_SERVER}${partner.icon}`
        : "";
      setFormData({
        _id: partner._id,
        icon: null,
        name: partner.name,
      });
      setPreview("");
      setOriginalPreview(serverImage);
    };

    if (isEdit) {
      get();
    }
  }, [isEdit]);
  const handleChange = (e) => {
    if (e.target.name === "icon") {
      const file = e.target.files[0];
      setFormData({ ...formData, icon: file });
      if (file) {
        setPreview(URL.createObjectURL(file));
      } else {
        // restore original image if cleared
        setPreview(originalPreview);
      }
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (formData.icon != null) {
      data.deleteImage = originalPreview.replace(
        import.meta.env.VITE_SERVER,
        ""
      );
    }
    dispatch(savePartner(data));
  };

  const handleBack = () => {
    navigate("/dashboard/partners");
  };

  return (
    <div>
      <div className="flex items-center mb-8">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          {isEdit ? "Edit Partner" : "Add New Partner"}
        </h1>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Partner Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter partner name"
                />
              </div>

              <div>
                <label
                  htmlFor="icon"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Upload Icon
                </label>
                <input
                  type="file"
                  id="icon"
                  name="icon"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Optional: Upload partner's image (PNG, JPG, etc.)
                </p>
              </div>

              {(preview || originalPreview) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon Preview
                  </label>
                  <img
                    src={preview || originalPreview}
                    alt="Partner icon preview"
                    className="w-16 h-16 rounded-full object-cover border border-gray-200"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? (
                <LoadingSpinner size="sm" text="" />
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Partner
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PartnerForm;
