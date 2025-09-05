import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import { removeProject } from '../features/projects/projectsSlice';
import {  setProjects } from '../features/projects/projectsSlice';
import useInfinite from '../utils/useInfinite';

const Projects = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { projects, loading } = useSelector((state) => state.projects);

  
  const { ref, data } = useInfinite({
    url: `${import.meta.env.VITE_SERVER}/api/v1/client/get-projects?page=:page`,
    initialPage: 0
  });

  useEffect(() => {
    if (data.length > 0) {
      dispatch(setProjects(data));
    }
  }, [data, dispatch]);

  const handleAddNew = () => {
    navigate('/dashboard/projects/new');
  };

  const handleEdit = (project) => {
    navigate(`/dashboard/projects/${project._id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch(removeProject(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-1">Manage your research and educational projects</p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Project
        </button>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading projects..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project._id}
              data={project}
              type="projects"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {projects.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No projects found</p>
              <p className="text-gray-400">Add your first project to get started</p>
            </div>
          )}
        </div>
      )}
      <div ref={ref}></div>
    </div>
  );
};

export default Projects;