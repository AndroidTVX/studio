
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Supplier } from '@/lib/types';
import { suppliers as initialSuppliers } from '@/lib/data';

interface SupplierContextType {
  suppliers: Supplier[];
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  updateSupplier: (id: string, supplier: Omit<Supplier, 'id'>) => void;
  deleteSupplier: (id: string) => void;
  getSupplierName: (id: string) => string;
}

const SupplierContext = createContext<SupplierContextType | undefined>(undefined);

export function SupplierProvider({ children }: { children: ReactNode }) {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);

  const addSupplier = (supplierData: Omit<Supplier, 'id'>) => {
    const newSupplier: Supplier = {
      id: `PROV-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      ...supplierData,
    };
    setSuppliers(prev => [...prev, newSupplier]);
  };

  const updateSupplier = (id: string, supplierData: Omit<Supplier, 'id'>) => {
    setSuppliers(prev => prev.map(s => s.id === id ? { id, ...supplierData } : s));
  };

  const deleteSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };
  
  const getSupplierName = (id: string) => {
    return suppliers.find(s => s.id === id)?.name || 'N/A';
  }

  return (
    <SupplierContext.Provider value={{ suppliers, addSupplier, updateSupplier, deleteSupplier, getSupplierName }}>
      {children}
    </SupplierContext.Provider>
  );
}

export function useSuppliers() {
  const context = useContext(SupplierContext);
  if (context === undefined) {
    throw new Error('useSuppliers must be used within a SupplierProvider');
  }
  return context;
}
