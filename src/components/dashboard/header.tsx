"use client";

import { motion } from "framer-motion";
import { OracleIcon, Instagram, RefreshCw } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  username?: string;
  onRefresh?: () => void;
  loading?: boolean;
}

export function Header({ username, onRefresh, loading }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong sticky top-0 z-50 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <OracleIcon className="w-10 h-10" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Audience Oracle
              </h1>
              <p className="text-xs text-zinc-500">
                Hidden insights for content creators
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {username && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-oracle-slate/50">
                <Instagram className="w-4 h-4 text-oracle-rose" />
                <span className="text-sm font-medium text-zinc-300">
                  @{username}
                </span>
              </div>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={onRefresh}
              loading={loading}
              icon={<RefreshCw className="w-4 h-4" />}
            >
              Refresh
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
