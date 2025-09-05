import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import Card from "../components/Card";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  removeTeamMember,
  setTeams,
} from "../features/teams/teamsSlice";
import useInfinite from "../utils/useInfinite";

const Teams = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { teams, loading } = useSelector((state) => state.teams);

  const { ref, data } = useInfinite({
    url: `${import.meta.env.VITE_SERVER}/api/v1/client/get-teams?page=:page`,
    initialPage: 0,
  });

  useEffect(() => {
    if (data.length > 0) {
      dispatch(setTeams(data));
    }
  }, [data, dispatch]);

  const handleAddNew = () => {
    navigate('/dashboard/teams/new');
  };

  const handleEdit = (member) => {
    navigate(`/dashboard/teams/${member._id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this team member?")) {
      dispatch(removeTeamMember(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Team Members</h1>
          <p className="text-gray-600 mt-1">
            Manage your team and staff members
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Member
        </button>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading team members..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((member) => (
            <Card
              key={member._id}
              data={member}
              type="teams"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {teams.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No team members found</p>
              <p className="text-gray-400">
                Add your first team member to get started
              </p>
            </div>
          )}
        </div>
      )}
      <div ref={ref}></div>
    </div>
  );
};

export default Teams;
