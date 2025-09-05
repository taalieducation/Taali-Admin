import React from 'react';
import { Edit, Trash2, Calendar, MapPin, User } from 'lucide-react';

const Card = ({ 
  data, 
  type, 
  onEdit, 
  onDelete,
  className = ""
}) => {

  const server = import.meta.env.VITE_SERVER

  const getCardContent = () => {
    switch (type) {
      case 'partners':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <img 
                src={`${server}${data.icon}` || 'https://via.placeholder.com/60x60'} 
                alt={data.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {data.name || 'Unnamed Partner'}
              </h3>
            </div>
          </div>
        );

      case 'teams':
        return (
          <div>
            <div className="flex items-center space-x-4 mb-3">
              <img 
                src={`${server}${data.image}` || 'https://via.placeholder.com/60x60'} 
                alt={data.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{data.name}</h3>
                <div className="flex items-center text-sm text-gray-500">
                  <User className="w-4 h-4 mr-1" />
                  {data.position}
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm line-clamp-3">{data.text}</p>
          </div>
        );

      case 'events':
        return (
          <div>
            <div className="mb-3">
              <img 
                src={`${server}${data.cover}` || 'https://via.placeholder.com/300x150'} 
                alt={data.title}
                className="w-full h-32 rounded-lg object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{data.title}</h3>
            <div className="space-y-1 text-sm text-gray-500 mb-3">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(data.date).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                {data.location}
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div>
            <div className="mb-3">
              <img 
                src={`${server}${data.cover}` || 'https://via.placeholder.com/300x150'} 
                alt={data.title}
                className="w-full h-32 rounded-lg object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{data.title}</h3>
            <p className="text-blue-600 text-sm font-medium mb-2">{data.description}</p>
          </div>
        );

      case 'gallery':
        return (
          <div>
            <div className="mb-3">
              <img 
                src={`${server}${data.image}` || 'https://via.placeholder.com/300x200'} 
                alt={data.title}
                className="w-full h-48 rounded-lg object-cover"
              />
            </div>
            <p className="text-gray-700 text-sm font-medium">{data.title}</p>
          </div>
        );

      default:
        return (
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Unknown Type</h3>
          </div>
        );
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 ${className}`}>
      {getCardContent()}
      
      <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-100">
        <button
          onClick={() => onEdit(data)}
          className="flex items-center px-3 py-1 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors duration-200"
        >
          <Edit className="w-4 h-4 mr-1" />
          Edit
        </button>
        <button
          onClick={() => onDelete(data._id)}
          className="flex items-center px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors duration-200"
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;