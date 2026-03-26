function query(collection, ...operations) {

    let result = collection.map(item => ({ ...item }));

    let filters = operations.filter(op => op.type === 'filter');
    let selects = operations.filter(op => op.type === 'select');

    for (let f of filters) {
        result = result.filter(item => {
            return f.values.includes(item[f.field]);
        });
    }

    if (selects.length > 0) {

        let fields = selects[0].fields;

        for (let i = 1; i < selects.length; i++) {
            fields = fields.filter(f => selects[i].fields.includes(f));
        }

        result = result.map(item => {
            let newObj = {};

            for (let key of fields) {
                if (key in item) {
                    newObj[key] = item[key];
                }
            }

            return newObj;
        });
    }

    return result;
}


function select(...fields) {
    return {
        type: 'select',
        fields: fields
    };
}


function filterIn(field, values) {
    return {
        type: 'filter',
        field: field,
        values: values
    };
}


module.exports = {
    query,
    select,
    filterIn
};