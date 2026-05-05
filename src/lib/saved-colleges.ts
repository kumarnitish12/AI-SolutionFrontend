import { CollegeListItem } from "@/types/college";

export function toggleSavedCollege(list: CollegeListItem[], college: CollegeListItem): CollegeListItem[] {
  const alreadySaved = list.some((item) => item.id === college.id);
  if (alreadySaved) {
    return list.filter((item) => item.id !== college.id);
  }
  return [...list, college];
}
