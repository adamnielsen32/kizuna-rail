import { getRouteById, getSchedulesByRoute } from '../../models/model.js';
import { monthNumberToShortName } from '../../includes/helpers.js';

export default async (req, res) => {
    const { routeId } = req.params;
    const details = await getRouteById(routeId);

    if (!details) {
        const err = new Error('Route not found');
        err.status = 404;
        throw err;
    }

    details.schedules = await getSchedulesByRoute(routeId);

    if (Array.isArray(details.operatingMonths)) {
        details.operatingMonths = details.operatingMonths.map(monthNumberToShortName);
    }

    res.render('routes/details', { 
        title: 'Route Details',
        details
    });
};