import { Link } from 'react-router-dom';
import { HeartIcon, EyeIcon, ChatBubbleBottomCenterTextIcon } from '@heroicons/react/24/outline';

export default function PostCard({ post }) {
  return (
    <div className="bg-[#2D2424] rounded-lg shadow-lg p-6 mb-6 hover:shadow-orange-500/20 transition duration-300">
      <div className="flex items-center mb-4">
        <img src={post.author.profilePic} alt={post.author.name} className="h-10 w-10 rounded-full mr-4" />
        <div>
          <p className="font-semibold text-white">{post.author.name}</p>
          <p className="text-xs text-gray-400">{post.date}</p>
        </div>
      </div>
      <Link to={`/post/${post.id}`}>
        <h2 className="text-2xl font-bold mb-2 text-white hover:text-orange-400 transition duration-200">
          {post.title}
        </h2>
      </Link>
      <p className="text-gray-300 mb-4">{post.text.substring(0, 150)}...</p>
      <div className="flex items-center justify-between text-sm text-gray-400">
        <div className="flex space-x-4">
          <div className="flex items-center space-x-1">
            <HeartIcon className="h-5 w-5" />
            <span>{post.likes}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ChatBubbleBottomCenterTextIcon className="h-5 w-5" />
            <span>{post.comments}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <EyeIcon className="h-5 w-5" />
          <span>{post.views} Views</span>
        </div>
      </div>
    </div>
  );
}