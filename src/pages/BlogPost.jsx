import React from 'react';
import { useParams, Link } from 'react-router-dom';
import posts from '../data/posts';
import { ArrowLeft, Calendar, User } from 'lucide-react';

export default function BlogPost() {
  const { id } = useParams();

  const post = posts.find(
    (p) => String(p.id) === String(id)
  );

  if (!post) {
    return (
      <div className="pt-24 text-center">
        <h1>Post não encontrado</h1>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-4 py-10">
        
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 mb-6 text-sm text-muted-foreground hover:text-accent"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao blog
        </Link>

        {post.image_url && (
          <img
            src={post.image_url}
            alt={post.title}
            className="w-full h-[400px] object-cover rounded-2xl mb-8"
          />
        )}

        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {post.author}
          </div>

          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {post.created_date}
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-6">
          {post.title}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>
      </div>
    </div>
  );
}