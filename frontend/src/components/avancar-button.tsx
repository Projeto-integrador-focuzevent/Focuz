import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

export const AvancarButton = () => {
  const navigate = useNavigate();
  return (
    <Button
      variant="outline"
      onClick={() => navigate(1)}
      className=" flex items-center gap-2"
    >
      <ArrowRight />
    </Button>
  );
};
