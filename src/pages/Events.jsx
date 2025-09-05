import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import Card from "../components/Card";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  removeEvent,
  setEvents,
} from "../features/events/eventsSlice";
import useInfinite from "../utils/useInfinite";

const Events = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { events, loading } = useSelector((state) => state.events);

  const { ref, data } = useInfinite({
    url: `${import.meta.env.VITE_SERVER}/api/v1/client/get-events?page=:page`,
    initialPage: 0
  });

  useEffect(() => {
    if (data.length > 0) {
      dispatch(setEvents(data));
    }
  }, [data, dispatch]);

  const handleAddNew = () => {
    navigate('/dashboard/events/new');
  };

  const handleEdit = (event) => {
    navigate(`/dashboard/events/${event._id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      dispatch(removeEvent(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Events</h1>
          <p className="text-gray-600 mt-1">
            Manage your events and activities
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Event
        </button>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading events..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card
              key={event._id}
              data={event}
              type="events"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
          {events.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No events found</p>
              <p className="text-gray-400">
                Add your first event to get started
              </p>
            </div>
          )}
        </div>
      )}
      <div ref={ref}></div>
    </div>
  );
};

export default Events;
