import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, TrendingUp, MessageCircle, ThumbsUp, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

const trends = [
  { id: 1, topic: "#CleanAnanthapuram", posts: 342 },
  { id: 2, topic: "JNTU Area Traffic", posts: 215 },
  { id: 3, topic: "Ram Nagar Parks", posts: 189 },
  { id: 4, topic: "Weekend Water Supply", posts: 156 },
];

const mockPosts = [
  {
    id: 1,
    user: "Ramesh Kumar",
    area: "Kamala Nagar",
    content: "The recent repairs on 4th cross road are great, but we still need speed breakers near the school zone. Many vehicles are speeding during morning hours.",
    likes: 45,
    comments: 12,
    timeAgo: "2 hours ago",
    category: "Suggestion"
  },
  {
    id: 2,
    user: "Priya S.",
    area: "JNTU Area",
    content: "Is anyone else experiencing low water pressure today? I've already raised a complaint but wanted to check if it's localized to my street or the whole area.",
    likes: 18,
    comments: 34,
    timeAgo: "5 hours ago",
    category: "Community Question"
  },
  {
    id: 3,
    user: "Anil Reddy",
    area: "Clock Tower Area",
    content: "Organizing a weekend clean-up drive near the Clock Tower park this Sunday at 7 AM. Gloves and bags provided! Let's make our city beautiful. ✨",
    likes: 156,
    comments: 42,
    timeAgo: "1 day ago",
    category: "Initiative"
  }
];

const Community = () => {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<any[]>([]);
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  const fetchPosts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/community");
      if (response.data.length > 0) {
        setPosts(response.data);
      } else {
        setPosts(mockPosts);
      }
    } catch (error) {
      setPosts(mockPosts);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAuthRequiredAction = (action: string) => {
    if (!isAuthenticated) {
      toast({ title: "Sign in Required", description: `Please log in to ${action}.` });
      navigate("/login");
      return false;
    }
    return true;
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleAuthRequiredAction("create a post") || !user) return;
    
    try {
      await axios.post("http://localhost:5000/api/community", {
        userId: user.id,
        content: newPostContent
      });
      setNewPostContent("");
      setShowNewPostForm(false);
      fetchPosts();
      toast({ title: "Post created successfully!" });
    } catch (error) {
      toast({ title: "Failed to create post", variant: "destructive" });
    }
  };

  const handleLike = async (postId: number, isMock: boolean) => {
    if (!handleAuthRequiredAction("like a post")) return;
    if (isMock) {
      toast({ title: "Liked!" });
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/community/${postId}/like`);
      fetchPosts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero text-white py-12 border-b border-indigo-500/20 shadow-lg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Ananthapuram Citizens Hub</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold mb-4 drop-shadow-sm">
              Community Voices
            </h1>
            <p className="text-white/80 text-lg">
              Connect with your neighbors, discuss local trends, suggest ideas, and build a better city together.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-extrabold text-foreground font-display">Latest Discussions</h2>
              <Button variant="outline" className="shadow-sm" onClick={() => {
                if (handleAuthRequiredAction("create a new post")) {
                  setShowNewPostForm(!showNewPostForm);
                }
              }}>
                {showNewPostForm ? "Cancel" : "New Post"}
              </Button>
            </div>

            {showNewPostForm && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="mb-6 shadow-sm border-primary/20 bg-primary/5">
                  <CardContent className="p-5">
                    <form onSubmit={handleCreatePost} className="space-y-4">
                      <Textarea 
                        placeholder="Share something with the community..." 
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        className="bg-background"
                        rows={3}
                        required
                      />
                      <div className="flex justify-end">
                        <Button type="submit">Post to Community</Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          {(post.username || post.user || "A").charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold flex items-center gap-2">
                            {post.username || post.user} 
                            {post.role === "official" && <Badge className="h-4 text-[10px]">Official</Badge>}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {post.location || post.area || "City"} • {post.createdAt || post.timeAgo}
                          </p>
                        </div>
                      </div>
                      {(post.category) && (
                        <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                          {post.category}
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-foreground/90 leading-relaxed mb-4 whitespace-pre-wrap">
                      {post.content}
                    </p>

                    <div className="flex items-center gap-6 pt-4 border-t border-border/50 text-muted-foreground">
                      <button 
                        className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                        onClick={() => handleLike(post.id, !post.createdAt)}
                      >
                        <ThumbsUp className="w-4 h-4" /> {post.likes}
                      </button>
                      <button 
                        className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                        onClick={() => handleAuthRequiredAction("comment on this post")}
                      >
                        <MessageCircle className="w-4 h-4" /> {post.comments || 0} Comments
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-muted">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Trending in Ananthapuram
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trends.map((trend, i) => (
                      <div key={trend.id} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <span className="text-muted-foreground font-bold text-sm w-4">{i + 1}</span>
                          <span className="font-medium group-hover:text-primary transition-colors">{trend.topic}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{trend.posts} posts</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* My Area Status */}
            {user?.location && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="shadow-card border-primary/20 bg-primary/5">
                  <CardContent className="p-5 text-center">
                    <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-extrabold mb-1 text-lg">Your Area: {user.location}</h3>
                    <p className="text-sm text-muted-foreground mb-4 font-medium">Connect with locals and participate in neighborhood initiatives.</p>
                    <Button className="w-full" variant="outline" onClick={() => toast({ title: "Neighborhood Hub", description: `Loading feed for ${user.location}...` })}>View Neighborhood</Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Community;
