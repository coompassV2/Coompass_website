
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getBookmarkedGuides, getGuideTitleFromId, removeBookmark } from "../guide-details/guideUtils";
import { BookmarkX, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export function BookmarkedGuides() {
  const copy = getHelpCopy(useLocale());
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load bookmarks from localStorage
    const loadedBookmarks = getBookmarkedGuides();
    setBookmarks(loadedBookmarks);
  }, []);

  const handleRemoveBookmark = (guideId: string) => {
    const success = removeBookmark(guideId);
    
    if (success) {
      // Update state to remove the bookmark
      setBookmarks(prev => prev.filter(id => id !== guideId));
      
      toast({
        title: copy.bookmarkRemoved,
        description: copy.bookmarkRemovedBody,
      });
    }
  };

  if (bookmarks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
        <h2 className="text-xl font-medium mb-2">{copy.noBookmarks}</h2>
        <p className="text-gray-500 mb-4">
          {copy.contactHelp}{" "}
          <a href="mailto:hello@coompass.org" className="text-coompass-success hover:underline">
            hello@coompass.org
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{copy.bookmarkedTitle}</h1>
      
      <div className="space-y-4">
        {bookmarks.map((guideId) => (
          <Card key={guideId} className="hover:border-primary/50 transition-colors">
            <CardContent className="p-4 flex justify-between items-center">
              <div className="flex-1">
                <p className="text-lg font-medium">{getGuideTitleFromId(guideId)}</p>
              </div>
              
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleRemoveBookmark(guideId)}
                className="text-gray-500 hover:text-red-600"
              >
                <BookmarkX className="h-4 w-4" />
                <span className="sr-only">{copy.removeBookmark}</span>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
