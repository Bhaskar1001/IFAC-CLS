using System;

namespace Ifaccls.Dto.PWRWeekly
{
    public class PWRWeeklyFetchUserAreasResponse
    {
        public string UserAreaCode { get; set; }
        public string UserAreaName { get; set; }
        public bool HasWeeklySchedule { get; set; }
    }
}
