import React, { createContext, useContext, useReducer } from 'react';

export interface Alumni {
  id: string;
  name: string;
  email: string;
  phone?: string;
  graduationYear: number;
  degree: string;
  currentCompany?: string;
  currentPosition?: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  registeredAt: string;
  lastActive?: string;
  documents?: string[];
  notes?: string;
}

interface AlumniState {
  alumni: Alumni[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  filters: {
    verificationStatus?: string;
    graduationYear?: number;
    degree?: string;
  };
}

type AlumniAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Alumni[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'UPDATE_ALUMNI'; payload: Alumni }
  | { type: 'DELETE_ALUMNI'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_FILTERS'; payload: AlumniState['filters'] }
  | { type: 'BULK_VERIFY'; payload: string[] };

const initialState: AlumniState = {
  alumni: [],
  loading: false,
  error: null,
  searchTerm: '',
  filters: {},
};

function alumniReducer(state: AlumniState, action: AlumniAction): AlumniState {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: null };
    case 'LOAD_SUCCESS':
      return { ...state, loading: false, alumni: action.payload };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'UPDATE_ALUMNI':
      return {
        ...state,
        alumni: state.alumni.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      };
    case 'DELETE_ALUMNI':
      return {
        ...state,
        alumni: state.alumni.filter((a) => a.id !== action.payload),
      };
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    case 'BULK_VERIFY':
      return {
        ...state,
        alumni: state.alumni.map((a) =>
          action.payload.includes(a.id)
            ? { ...a, verificationStatus: 'verified' as const }
            : a
        ),
      };
    default:
      return state;
  }
}

// Sample data
const sampleAlumni: Alumni[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1234567890',
    graduationYear: 2020,
    degree: 'Computer Science',
    currentCompany: 'Tech Corp',
    currentPosition: 'Software Engineer',
    verificationStatus: 'verified',
    registeredAt: '2024-01-15T10:30:00Z',
    lastActive: '2024-01-20T14:20:00Z',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    graduationYear: 2019,
    degree: 'Business Administration',
    currentCompany: 'StartupXYZ',
    currentPosition: 'Product Manager',
    verificationStatus: 'pending',
    registeredAt: '2024-01-18T09:15:00Z',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    graduationYear: 2021,
    degree: 'Marketing',
    verificationStatus: 'pending',
    registeredAt: '2024-01-20T16:45:00Z',
  },
];

const AlumniContext = createContext<{
  state: AlumniState;
  loadAlumni: () => void;
  updateAlumni: (alumni: Alumni) => void;
  deleteAlumni: (id: string) => void;
  setSearch: (term: string) => void;
  setFilters: (filters: AlumniState['filters']) => void;
  bulkVerify: (ids: string[]) => void;
} | null>(null);

export function AlumniProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(alumniReducer, initialState);

  const loadAlumni = () => {
    dispatch({ type: 'LOAD_START' });
    setTimeout(() => {
      dispatch({ type: 'LOAD_SUCCESS', payload: sampleAlumni });
    }, 1000);
  };

  const updateAlumni = (alumni: Alumni) => {
    dispatch({ type: 'UPDATE_ALUMNI', payload: alumni });
  };

  const deleteAlumni = (id: string) => {
    dispatch({ type: 'DELETE_ALUMNI', payload: id });
  };

  const setSearch = (term: string) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  };

  const setFilters = (filters: AlumniState['filters']) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const bulkVerify = (ids: string[]) => {
    dispatch({ type: 'BULK_VERIFY', payload: ids });
  };

  return (
    <AlumniContext.Provider
      value={{
        state,
        loadAlumni,
        updateAlumni,
        deleteAlumni,
        setSearch,
        setFilters,
        bulkVerify,
      }}
    >
      {children}
    </AlumniContext.Provider>
  );
}

export function useAlumni() {
  const context = useContext(AlumniContext);
  if (!context) {
    throw new Error('useAlumni must be used within an AlumniProvider');
  }
  return context;
}