using System;
using System.Collections.Generic;

namespace Ifaccls.Dto.PWRWeekly
{
    public class PWRWeeklySaveRequest
    {
        public string DocumentNo { get; set; }
        public int Year { get; set; }
        public string Month { get; set; }
        public string PeriodicWorkType { get; set; } = "Weekly";
        public List<PWRWeeklyDetailRequest> Details { get; set; } = new();
    }

    public class PWRWeeklyDetailRequest
    {
        public string UserAreaCode { get; set; }
        public string Status { get; set; } = "Done";
        public bool ScopeA1 { get; set; }
        public bool ScopeA2 { get; set; }
        public bool ScopeA3 { get; set; }
        public bool ScopeA4 { get; set; }
        public bool ScopeA5 { get; set; }
        public bool ScopeA6 { get; set; }
        public bool ScopeA7 { get; set; }
        public bool IsLocked { get; set; }
    }
}
