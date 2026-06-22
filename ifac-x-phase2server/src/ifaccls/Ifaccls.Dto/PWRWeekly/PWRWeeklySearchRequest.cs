using System;

namespace Ifaccls.Dto.PWRWeekly
{
    public class PWRWeeklySearchRequest
    {
        public string FilterOperator { get; set; } = "all";
        public string SearchField { get; set; }
        public string SearchCondition { get; set; }
        public string SearchValue { get; set; }
    }
}
