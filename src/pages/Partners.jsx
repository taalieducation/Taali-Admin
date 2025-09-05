import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import Card from "../components/Card";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  removePartner,
  setPartners,
} from "../features/partners/partnersSlice";
import useInfinite from "../utils/useInfinite";

const Partners = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { partners, loading } = useSelector((state) => state.partners);
  const { ref, data } = useInfinite({
    url: `${import.meta.env.VITE_SERVER}/api/v1/client/get-partners?page=:page`,
    initialPage: 0
  });

  useEffect(() => {
    if (data.length > 0) {
      dispatch(setPartners(data));
    }
  }, [data, dispatch]);

  const handleAddNew = () => {
    navigate('/dashboard/partners/new');
  };

  const handleEdit = (partner) => {
    navigate(`/dashboard/partners/${partner._id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this partner?")) {
      dispatch(removePartner(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Partners</h1>
          <p className="text-gray-600 mt-1">
            Manage your business partners and collaborators
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Partner
        </button>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading partners..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <Card
              key={partner._id}
              data={partner}
              type="partners"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {partners.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No partners found</p>
              <p className="text-gray-400">
                Add your first partner to get started
              </p>
            </div>
          )}
        </div>
      )}
      <div className="w-full" ref={ref} />
    </div>
  );
};

export default Partners;
