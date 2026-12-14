
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function PostCardSkeleton() {
  return (
    <Card className="p-0 my-4 overflow-hidden">
      {/* Header */}
      <CardHeader className="bg-blue-400 p-5">
        <div className="flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <Skeleton circle width={40} height={40} />

            <div className="flex flex-col gap-1">
              <Skeleton width={100} height={15} />
              <Skeleton width={70} height={12} />
            </div>
          </div>

          <Skeleton width={65} height={35} borderRadius={6} />
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent className="py-4">
        <div className="mb-4">
          <Skeleton count={3} />
        </div>

        <Skeleton
          width="100%"
          height={300}
          borderRadius={8}
        />
      </CardContent>

      {/* Footer */}
      <CardFooter className="bg-blue-400 p-5">
        <div className="flex justify-between w-full">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Skeleton width={20} height={15} />
              <Skeleton circle width={22} height={22} />
            </div>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
