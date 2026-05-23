import { getAllRoutes, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const regions = await getListOfRegions();
    const seasons = await getListOfSeasons();
    const allRoutes = await getAllRoutes();

    const { region, season } = req.query;

    let routes = allRoutes;

    if (region && region !== 'all') {
        routes = routes.filter(
            route => route.region.toLowerCase() === region.toLowerCase()
        );
    }

    if (season && season !== 'all') {
        routes = routes.filter(
            route => route.bestSeason.toLowerCase() === season.toLowerCase()
        );
    }

    res.render('routes/list', { 
        title: 'Scenic Train Routes',
        regions,
        seasons,
        routes,
        query: { region: region || 'all', season: season || 'all' }
    });
};