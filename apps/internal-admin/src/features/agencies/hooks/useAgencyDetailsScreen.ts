import { useToast } from "@/shared/toast";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AgencyStatus } from "../types/agency.type";
import { getPlaceholderAgencyDetails } from "../utils/agencies-placeholder";

export const useAgencyDetailsScreen = () => {
  const params = useParams<{ id: string }>();
  const agencyId = Number(params.id);
  const { addToast } = useToast();

  // Placeholder lookup — becomes a query hook once the API has an agency
  // details endpoint. Status lives in local state so suspend/reactivate show
  // their effect here; it isn't shared with the list page.
  const [details, setDetails] = useState(() =>
    getPlaceholderAgencyDetails(agencyId),
  );
  const [isSuspendOpen, setIsSuspendOpen] = useState(false);
  const [isReactivateOpen, setIsReactivateOpen] = useState(false);

  const updateStatus = (status: AgencyStatus) =>
    setDetails((prev) => (prev ? { ...prev, status } : prev));

  const handleSuspend = () => {
    if (!details) return;
    updateStatus("Suspended");
    addToast({
      variant: "success",
      title: "Agency suspended",
      description: `${details.name} has been suspended.`,
    });
    setIsSuspendOpen(false);
  };

  const handleReactivate = () => {
    if (!details) return;
    updateStatus("Active");
    addToast({
      variant: "success",
      title: "Agency reactivated",
      description: `${details.name} has been reactivated.`,
    });
    setIsReactivateOpen(false);
  };

  return {
    details,
    isSuspendOpen,
    setIsSuspendOpen,
    isReactivateOpen,
    setIsReactivateOpen,
    handleSuspend,
    handleReactivate,
  };
};
