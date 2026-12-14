import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, MessageCircle, Share2, Users, Trophy, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  modality: string;
  likes: number;
  comments: number;
  timestamp: Date;
  isLiked: boolean;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  modality: string;
  participants: number;
  duration: string;
  reward: string;
}

export default function CommunityHub() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', modality: 'general' });
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    loadCommunityData();
  }, []);

  const loadCommunityData = async () => {
    // Mock data - in real app, load from Supabase
    const mockPosts: CommunityPost[] = [
      {
        id: '1',
        author: 'Sarah M.',
        avatar: 'SM',
        title: 'Amazing breakthrough with shadow work!',
        content: 'After 3 weeks of consistent shadow work practice, I finally had a major breakthrough with my inner critic. The integration process is incredible - I can literally feel my neural pathways rewiring!',
        modality: 'shadowwork',
        likes: 24,
        comments: 8,
        timestamp: new Date('2024-01-15'),
        isLiked: false
      },
      {
        id: '2',
        author: 'Michael R.',
        avatar: 'MR',
        title: 'EFT for anxiety - life changing!',
        content: 'Using EFT tapping for my anxiety has been transformational. My HRV scores have improved 40% in just 2 weeks. The neuroplasticity is real!',
        modality: 'eft',
        likes: 31,
        comments: 12,
        timestamp: new Date('2024-01-14'),
        isLiked: true
      },
      {
        id: '3',
        author: 'Lisa K.',
        avatar: 'LK',
        title: 'Tai Chi morning routine success',
        content: 'Started the 21-day Tai Chi challenge and my balance and mindfulness have improved dramatically. Love the community support!',
        modality: 'taichi',
        likes: 18,
        comments: 5,
        timestamp: new Date('2024-01-13'),
        isLiked: false
      }
    ];

    const mockChallenges: Challenge[] = [
      {
        id: '1',
        title: '21-Day Meditation Mastery',
        description: 'Build a consistent meditation practice with progressive techniques',
        modality: 'meditation',
        participants: 1247,
        duration: '21 days',
        reward: 'Meditation Master Badge'
      },
      {
        id: '2',
        title: 'Shadow Integration Journey',
        description: 'Deep dive into shadow work with guided exercises and community support',
        modality: 'shadowwork',
        participants: 432,
        duration: '30 days',
        reward: 'Shadow Warrior Certification'
      },
      {
        id: '3',
        title: 'Calisthenics Strength Builder',
        description: 'Progressive bodyweight training for all fitness levels',
        modality: 'calisthenics',
        participants: 856,
        duration: '28 days',
        reward: 'Body Mastery Achievement'
      }
    ];

    setPosts(mockPosts);
    setChallenges(mockChallenges);
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const createPost = async () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    
    setIsCreating(true);
    
    // In real app, save to Supabase
    const post: CommunityPost = {
      id: Date.now().toString(),
      author: 'You',
      avatar: 'YU',
      title: newPost.title,
      content: newPost.content,
      modality: newPost.modality,
      likes: 0,
      comments: 0,
      timestamp: new Date(),
      isLiked: false
    };

    setPosts(prev => [post, ...prev]);
    setNewPost({ title: '', content: '', modality: 'general' });
    setIsCreating(false);
  };

  const joinChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(challenge =>
      challenge.id === challengeId
        ? { ...challenge, participants: challenge.participants + 1 }
        : challenge
    ));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Community Hub</h1>
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-500" />
          <span className="text-sm text-muted-foreground">2,847 active members</span>
        </div>
      </div>

      <Tabs defaultValue="feed" className="space-y-4">
        <TabsList>
          <TabsTrigger value="feed">Community Feed</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="create">Share Your Journey</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {posts.map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>{post.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{post.author}</h3>
                          <p className="text-sm text-muted-foreground">
                            {post.timestamp.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">{post.modality}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-2">{post.title}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{post.content}</p>
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLike(post.id)}
                        className={post.isLiked ? 'text-red-500' : ''}
                      >
                        <Heart className={`h-4 w-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                        {post.likes}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {post.comments}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Top Contributors</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['Sarah M.', 'Michael R.', 'Lisa K.', 'David P.'].map((name, index) => (
                    <div key={name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{name}</span>
                      </div>
                      <Badge variant="outline">#{index + 1}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Weekly Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>New Posts</span>
                    <span className="font-semibold">47</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Active Discussions</span>
                    <span className="font-semibold">23</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Challenge Completions</span>
                    <span className="font-semibold">156</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="challenges" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {challenges.map((challenge) => (
              <Card key={challenge.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{challenge.title}</span>
                    <Trophy className="h-5 w-5 text-yellow-500" />
                  </CardTitle>
                  <CardDescription>{challenge.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Duration:</span>
                      <span className="font-semibold">{challenge.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Participants:</span>
                      <span className="font-semibold">{challenge.participants.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Reward:</span>
                      <Badge variant="secondary">{challenge.reward}</Badge>
                    </div>
                    <Button 
                      onClick={() => joinChallenge(challenge.id)}
                      className="w-full"
                    >
                      Join Challenge
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Share Your Journey</CardTitle>
              <CardDescription>
                Inspire others with your transformation story
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={newPost.title}
                  onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="What's your breakthrough?"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Modality</label>
                <select
                  value={newPost.modality}
                  onChange={(e) => setNewPost(prev => ({ ...prev, modality: e.target.value }))}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="general">General</option>
                  <option value="meditation">Meditation</option>
                  <option value="shadowwork">Shadow Work</option>
                  <option value="eft">EFT</option>
                  <option value="calisthenics">Calisthenics</option>
                  <option value="taichi">Tai Chi</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Your Story</label>
                <Textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Share your experience, insights, or breakthrough moments..."
                  rows={4}
                />
              </div>
              <Button onClick={createPost} disabled={isCreating}>
                {isCreating ? 'Sharing...' : 'Share Your Story'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}