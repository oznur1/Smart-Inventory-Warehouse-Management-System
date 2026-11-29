
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  QueryFailedError,
  Repository,
} from 'typeorm';

import { InjectRepository } from '@nestjs/typeorm';

import { Warehouse } from './entities/warehouse.entity';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { QueryWarehouseDto } from './dto/query-warehouse.dto';

@Injectable()
export class WarehousesService {
  constructor(
    @InjectRepository(Warehouse)
    private readonly warehouseRepository: Repository<Warehouse>,
  ) {}

  // 1. Create a warehouse
  async create(
    createWarehouseDto: CreateWarehouseDto,
  ): Promise<Warehouse> {
    const existingWarehouse = await this.warehouseRepository.findOne({
      where: {
        code: createWarehouseDto.code,
      },
    });

    if (existingWarehouse) {
      throw new ConflictException(
        'A warehouse with this code already exists.',
      );
    }

    const warehouse = this.warehouseRepository.create(
      createWarehouseDto,
    );

    try {
      return await this.warehouseRepository.save(warehouse);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException(
          'A warehouse with this code already exists.',
        );
      }

      throw error;
    }
  }

  // 2. Get all warehouses with pagination, filtering and sorting
  async findAll(query: QueryWarehouseDto) {
    const {
      page = 1,
      limit = 10,
      search,
      isActive,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const queryBuilder = this.warehouseRepository
      .createQueryBuilder('warehouse');

    // Search by warehouse name or code
    if (search) {
      queryBuilder.andWhere(
        '(warehouse.name ILIKE :search OR warehouse.code ILIKE :search)',
        {
          search: `%${search}%`,
        },
      );
    }

    // Filter by active status
    if (typeof isActive === 'boolean') {
      queryBuilder.andWhere(
        'warehouse.isActive = :isActive',
        {
          isActive,
        },
      );
    }

    // Allowed sorting fields
    const allowedSortFields: Record<string, string> = {
      name: 'warehouse.name',
      code: 'warehouse.code',
      createdAt: 'warehouse.createdAt',
    };

    queryBuilder
      .orderBy(
        allowedSortFields[sortBy] ?? 'warehouse.createdAt',
        sortOrder,
      )
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // 3. Get a warehouse by ID
  async findOne(id: number): Promise<Warehouse> {
    const warehouse = await this.warehouseRepository.findOne({
      where: {
        id,
      },
    });

    if (!warehouse) {
      throw new NotFoundException(
        `Warehouse with ID ${id} was not found.`,
      );
    }

    return warehouse;
  }

  // 4. Update a warehouse
  async update(
    id: number,
    updateWarehouseDto: UpdateWarehouseDto,
  ): Promise<Warehouse> {
    const warehouse = await this.findOne(id);

    if (updateWarehouseDto.code) {
      const existingWarehouse = await this.warehouseRepository.findOne({
        where: {
          code: updateWarehouseDto.code,
        },
      });

      if (
        existingWarehouse &&
        existingWarehouse.id !== id
      ) {
        throw new ConflictException(
          'A warehouse with this code already exists.',
        );
      }
    }

    Object.assign(warehouse, updateWarehouseDto);

    try {
      return await this.warehouseRepository.save(warehouse);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException(
          'A warehouse with this code already exists.',
        );
      }

      throw error;
    }
  }

  // 5. Delete a warehouse
  async remove(id: number): Promise<void> {
    const warehouse = await this.findOne(id);

    try {
      await this.warehouseRepository.remove(warehouse);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23503'
      ) {
        throw new ConflictException(
          'This warehouse cannot be deleted because it has related locations.',
        );
      }

      throw error;
    }
  }
}
