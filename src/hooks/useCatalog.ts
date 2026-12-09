import { useCallback } from 'react';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getAllBookings, getBookingsForUser, getCourses, getMyEnrollments, getProfessionals, getProfiles, getServices } from '@/lib/data';
import type { Booking, Course, Enrollment, Professional, Profile, Service } from '@/lib/types';

export function useServices(includeInactive = false) {
  const loader = useCallback(() => getServices(includeInactive), [includeInactive]);
  return useAsyncData<Service[]>(loader, []);
}

export function useCourses(includeInactive = false) {
  const loader = useCallback(() => getCourses(includeInactive), [includeInactive]);
  return useAsyncData<Course[]>(loader, []);
}

export function useProfessionals() {
  const loader = useCallback(() => getProfessionals(), []);
  return useAsyncData<Professional[]>(loader, []);
}

export function useUserBookings(userId?: string) {
  const loader = useCallback(() => userId ? getBookingsForUser(userId) : Promise.resolve([]), [userId]);
  return useAsyncData<Booking[]>(loader, []);
}

export function useAllBookings() {
  const loader = useCallback(() => getAllBookings(), []);
  return useAsyncData<Booking[]>(loader, []);
}

export function useProfiles() {
  const loader = useCallback(() => getProfiles(), []);
  return useAsyncData<Profile[]>(loader, []);
}

export function useEnrollments(userId?: string) {
  const loader = useCallback(() => userId ? getMyEnrollments(userId) : Promise.resolve([]), [userId]);
  return useAsyncData<Enrollment[]>(loader, []);
}
