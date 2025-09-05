import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { saveGalleryItem } from "../features/gallery/gallerySlice";
import LoadingSpinner from "../components/LoadingSpinner";
import { GetData } from "../utils/Fetch";

const GalleryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.gallery);

  const isEdit = id !== "new";

  const [formData, setFormData] = useState({
    image: null,
    title: "",
  });

  const [preview, setPreview] = useState("");
  const [originalPreview, setOriginalPreview] = useState("");

  useEffect(() => {
    const get = async () => {
      const gallery = (await GetData(`/api/v1/client/get-gallery/${id}`))?.data;
      const serverImage = gallery?.image
        ? gallery.image?.includes(import.meta.env.VITE_SERVER)
          ? gallery?.image
          : `${import.meta.env.VITE_SERVER}${gallery.image}`
        : "";
      setFormData({
        _id: gallery._id,
        image: null,
        title: gallery.title,
      });
      setPreview("");
      setOriginalPreview(serverImage);
    };

    if (isEdit) {
      get();
    }
  }, [isEdit]);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      setFormData({ ...formData, image: file });
      if (file) {
        setPreview(URL.createObjectURL(file));
      } else {
        setPreview(originalPreview); // restore original image if cleared
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (formData.image != null) {
      data.deleteImage = originalPreview.replace(
        import.meta.env.VITE_SERVER,
        ""
      );
    }
    dispatch(saveGalleryItem(data));
  };

  const handleBack = () => navigate("/dashboard/gallery");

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
          {isEdit ? "Edit Image" : "Add New Image"}
        </h1>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label
                  htmlFor="image"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Upload Image
                </label>
                <input
                  type="file"
                  id="image"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Upload gallery image (PNG, JPG, etc.)
                </p>
              </div>

              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter image title"
                />
              </div>

              {(preview || originalPreview) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image Preview
                  </label>
                  <img
                    src={preview || originalPreview}
                    alt="Preview"
                    className="w-full max-w-md h-64 rounded-lg object-cover border border-gray-200"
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
                  Save Image
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GalleryForm;
