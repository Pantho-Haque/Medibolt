import { db } from "../drivers/db.js";

export default async (req, res) => {
    try {
        const { table } = req.params;
        const queryParams = req.query;
        
        let query = db.selectFrom(table).selectAll();
        
        Object.entries(queryParams).forEach(([column, value]) => {
          // Handle special case for exact matching with parameter names ending with _exact
          if (column.endsWith('_exact')) {
            const actualColumn = column.replace(/_exact$/, '');
            query = query.where(actualColumn, '=', value);
          } else if (value === 'null') {
            query = query.where(column, 'is', null);
          } else if (value === 'not_null') {
            query = query.where(column, 'is not', null);
          } else if (!isNaN(value) && value !== '') {
            query = query.where(column, '=', parseFloat(value));
          } else {
            query = query.where(column, 'ilike', `%${value}%`);
          }
        });
        
        if (Object.keys(queryParams).length === 0) {
          query = query.limit(100);
        }
        
        const results = await query.execute();
        
        if (results.length === 0) {
          return res.status(200).json({
            status: "Success",
            message: `No records found in table ${table} with the specified criteria`,
            data: []
          });
        }
        
        res.status(200).json({
          status: "success",
          data: results
        });
      } catch (error) {
        console.error('Database query error:', error);
        res.status(500).json({
          status: "error",
          message: "Failed to retrieve data from database",
          error: error.message
        });
      }
}