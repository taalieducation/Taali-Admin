import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { saveProject } from "../features/projects/projectsSlice";
import LoadingSpinner from "../components/LoadingSpinner";
import { GetData } from "../utils/Fetch";

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.projects);

  const isEdit = id !== "new";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "<p>Enter project description...</p>",
    cover: "", // server cover URL or empty
  });

  const [preview, setPreview] = useState(""); // live preview
  const [originalPreview, setOriginalPreview] = useState(""); // server cover

  useEffect(() => {
    const get = async () => {
      const project = (await GetData(`/api/v1/client/get-project/${id}`)).data;
      const serverCover = project.cover
        ? project.cover.includes(import.meta.env.VITE_SERVER)
          ? project.cover
          : `${import.meta.env.VITE_SERVER}${project.cover}`
        : "";
      setFormData({
        _id: project._id,
        title: project.title,
        description: project.description,
        content: project.content,
        cover: null,
      });
      setOriginalPreview(serverCover);
      setPreview(""); // reset preview
    };

    if (isEdit) get();
  }, [isEdit, id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cover") {
      const file = files[0];
      setFormData((prev) => ({ ...prev, cover: file }));
      setPreview(file ? URL.createObjectURL(file) : ""); // if cleared, preview empty
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleContentChange = (content) => {
    setFormData((prev) => ({ ...prev, content }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (formData.cover != null) {
      data.deleteImage = originalPreview.replace(
        import.meta.env.VITE_SERVER,
        ""
      );
    }
    dispatch(saveProject(data));
  };

  const handleBack = () => {
    setPreview("");
    navigate("/dashboard/projects");
  };

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline"],
      ["link"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["clean"],
    ],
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
          {isEdit ? "Edit Project" : "Add New Project"}
        </h1>
      </div>

      <div className="max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 gap-6">
              {/* title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Project Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter project title"
                />
              </div>

              {/* description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Short Description
                </label>
                <input
                  type="text"
                  id="description"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Brief description of the project"
                />
              </div>

              {/* cover upload */}
              <div>
                <label
                  htmlFor="cover"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Upload Cover Image
                </label>
                <input
                  type="file"
                  id="cover"
                  name="cover"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Optional: Upload project cover image (PNG, JPG, etc.)
                </p>
              </div>

              {/* cover preview */}
              {(preview || originalPreview) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cover Image Preview
                  </label>
                  <img
                    src={preview || originalPreview}
                    alt="Project preview"
                    className="w-full max-w-md h-64 rounded-lg object-cover border border-gray-200"
                  />
                </div>
              )}

              {/* content editor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detailed Content
                </label>
                <div className="border border-gray-300 rounded-md">
                  <ReactQuill
                    theme="snow"
                    value={formData.content}
                    onChange={handleContentChange}
                    modules={quillModules}
                    className="bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* actions */}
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
                  Save Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
