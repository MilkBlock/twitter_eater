import React from 'react';
import { KeyAccountAnalysis } from '../types';
import { MessageCircle } from 'lucide-react';

interface AccountCardProps {
  account: KeyAccountAnalysis;
}

const AccountCard: React.FC<AccountCardProps> = ({ account }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <img 
          src={account.profile_pic_url} 
          alt={account.name} 
          className="w-12 h-12 rounded-full object-cover border border-slate-200"
          onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/200'; }}
        />
        <div className="overflow-hidden">
          <h4 className="font-bold text-slate-800 truncate">{account.name}</h4>
          <p className="text-xs text-slate-400 truncate">@{account.username}</p>
        </div>
      </div>
      
      <div className="bg-slate-50 p-3 rounded-lg flex-1">
        <div className="flex items-start gap-2">
          <MessageCircle className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
          <p className="text-sm text-slate-600 italic">
            "{account.opinion}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
