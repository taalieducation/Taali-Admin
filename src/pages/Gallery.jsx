import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import Card from "../components/Card";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  removeGalleryItem,
  setGallery,
} from "../features/gallery/gallerySlice";
import useInfinite from "../utils/useInfinite";

const Gallery = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { gallery, loading } = useSelector((state) => state.gallery);

  const { ref, data } = useInfinite({
    url: `${import.meta.env.VITE_SERVER}/api/v1/client/get-galleries?page=:page`,
    initialPage: 0,
  });

  useEffect(() => {
    if (data.length > 0) {
      dispatch(setGallery(data));
    }
  }, [data, dispatch]);

  const handleAddNew = () => {
    navigate('/dashboard/gallery/new');
  };

  const handleEdit = (item) => {
    navigate(`/dashboard/gallery/${item._id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this image?")) {
      dispatch(removeGalleryItem(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-600 mt-1">Manage your image gallery</p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Image
        </button>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading gallery..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {gallery.map((item) => (
            <Card
              key={item._id}
              data={item}
              type="gallery"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {gallery.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No images found</p>
              <p className="text-gray-400">
                Add your first image to get started
              </p>
            </div>
          )}
        </div>
      )}

      <div ref={ref}></div>
    </div>
  );
};

export default Gallery;
